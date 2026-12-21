import { c2mChart } from "../../dist/index.mjs";

/**
 * A stacked bar chart where each point is described with its share of the bar.
 *
 * Moving through the "All" group reads each bar's parts, e.g. "Age 62, $3,000: Pension 60%, Social Security 30%,
 * Savings 10%". In the other groups, each point also gets its share of the total, e.g. "Age 62, $1,800, 60% of
 * total". The translationCallback uses the point's pointIndex and groupIndex to look up the other groups' values
 * at the same x. The checkbox switches back to the default descriptions, for comparison.
 * @param {HTMLCanvasElement} canvas - the chart's canvas
 * @param {HTMLElement} cc - the element for screen reader announcements
 */
export const stackedBarPercent = (canvas, cc) => {
    const ages = [62, 63, 64, 65, 66, 67, 68, 69, 70];
    const datasets = [
        {
            label: "Pension",
            backgroundColor: "#1f77b4",
            data: [1800, 1850, 1900, 1950, 2000, 2050, 2100, 2150, 2200]
        },
        {
            label: "Social Security",
            backgroundColor: "#ff7f0e",
            data: [900, 960, 1030, 1110, 1190, 1280, 1380, 1490, 1600]
        },
        {
            label: "Savings",
            backgroundColor: "#2ca02c",
            data: [300, 300, 300, 300, 250, 250, 200, 200, 150]
        }
    ];
    const money = (value) => "$" + value.toLocaleString("en-US");
    const percent = (part, whole) =>
        whole === 0 ? "0%" : Math.round((part / whole) * 100) + "%";

    const toggle = document.createElement("label");
    const useCustom = document.createElement("input");
    useCustom.type = "checkbox";
    useCustom.checked = true;
    toggle.append(useCustom, " Describe each point's share of the bar");
    canvas.before(toggle);

    const myChart = new Chart(canvas, {
        type: "bar",
        data: {
            labels: ages,
            datasets
        },
        options: {
            plugins: {
                title: {
                    display: true,
                    text: "Monthly retirement income by source"
                },
                // Keep every source visible, so the shares always add up to the bar
                legend: { onClick: null }
            },
            scales: {
                x: { stacked: true },
                y: { stacked: true }
            }
        }
    });

    const { err } = c2mChart({
        type: "bar",
        title: "Monthly retirement income by source",
        element: canvas,
        cc,
        axes: {
            x: {
                label: "Age",
                valueLabels: ages.map(String)
            },
            y: {
                label: "Monthly income",
                format: money
            }
        },
        data: Object.fromEntries(
            datasets.map(({ label, data }) => [label, data])
        ),
        options: {
            stack: true,
            onFocusCallback: ({ slice, index }) => {
                const groupIndex = datasets.findIndex(
                    ({ label }) => label === slice
                );
                const toHighlight =
                    groupIndex === -1
                        ? datasets.map((_, datasetIndex) => ({
                              datasetIndex,
                              index
                          }))
                        : [{ datasetIndex: groupIndex, index }];
                myChart.setActiveElements(toHighlight);
                myChart.tooltip?.setActiveElements(toHighlight, {});
                myChart.update();
            },
            translationCallback: ({ id, evaluators }) => {
                if (!useCustom.checked || id !== "point-xy") {
                    // Use the default text
                    return false;
                }
                const { x, y, pointIndex, groupIndex } = evaluators;
                const values = datasets.map(({ data }) => data[pointIndex]);
                const total = values.reduce((sum, value) => sum + value, 0);

                // With stack: true, group 0 is "All", the sum of the others
                if (groupIndex === 0) {
                    const parts = datasets.map(
                        ({ label }, i) =>
                            `${label} ${percent(values[i], total)}`
                    );
                    return `Age ${x}, ${y}: ${parts.join(", ")}`;
                }
                const share = percent(values[groupIndex - 1], total);
                return `Age ${x}, ${y}, ${share} of total`;
            }
        }
    });

    if (err) {
        console.error(err);
    }
};
