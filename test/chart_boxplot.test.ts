import { c2mChart } from "../src/c2mChart";
import { MockAudioEngine } from "./_mockAudioEngine";

jest.useFakeTimers();
window.AudioContext = jest.fn().mockImplementation(() => {
    return {};
});

const audioEngine = new MockAudioEngine();

const regions = [
    "Western Europe",
    "Latin America and Caribbean",
    "North America",
    "Australia and New Zeland",
    "Middle East and Northern Africa",
    "Southeastern Asia",
    "Central and Eastern Europe",
    "Eastern Asia",
    "Sub-Saharan Africa",
    "Southern Asia"
];

const title = "World Happiness Report";
const axes = {
    x: {
        label: "Region",
        valueLabels: regions
    },
    y: {
        label: "Average Happiness Score"
    }
};
const data = [
    { x: 0, low: 5.03, q1: 6.36, median: 6.91, q3: 7.34, high: 7.53 },
    {
        x: 1,
        low: 4.87,
        q1: 5.8,
        median: 6.13,
        mean: 6.22,
        q3: 6.66,
        high: 7.09,
        outlier: [4.03]
    },
    { x: 2, low: 7.1, q1: 7.18, median: 7.25, q3: 7.33, high: 7.4 },
    { x: 3, low: 7.31, q1: 7.32, median: 7.32, q3: 7.33, high: 7.33 },
    { x: 4, low: 3.07, q1: 4.78, median: 5.3, q3: 6.3, high: 7.27 },
    { x: 5, low: 3.91, q1: 4.88, median: 5.28, q3: 6.01, high: 6.74 },
    { x: 6, low: 4.22, q1: 5.15, median: 5.49, q3: 5.81, high: 6.6 },
    { x: 7, low: 4.91, q1: 5.3, median: 5.65, q3: 5.9, high: 6.38 },
    {
        x: 8,
        low: 2.91,
        q1: 3.74,
        median: 4.13,
        q3: 4.43,
        high: 5.44,
        outlier: [5.648]
    },
    {
        x: 9,
        low: 4.4,
        q1: 4.41,
        median: 4.64,
        q3: 4.96,
        high: 5.2,
        outlier: [3.36, 3]
    }
];

// Navigate box plot without outliers
// Navigate with outlier
// Navigate between outliers

test("Checking out the outliers", () => {
    const mockElement = document.createElement("div");
    const mockElementCC = document.createElement("div");
    const { err } = c2mChart({
        type: "box",
        title,
        axes,
        data,
        element: mockElement,
        cc: mockElementCC,
        audioEngine
    });
    expect(err).toBe(null);

    mockElement.dispatchEvent(new Event("focus"));
    audioEngine.reset();

    // Confirm that a summary was generated
    expect(mockElementCC.textContent).toEqual(
        `Sonified chart titled "World Happiness Report". Box chart. X is "Region" from Western Europe to Southern Asia. Y is "Average Happiness Score" from 2.91 to 7.53. Use arrow keys to navigate. Press H for more hotkeys.`
    );

    [
        {
            press: { key: " " },
            text: "All, Western Europe, 7.53 - 5.03",
            count: 5
        },
        {
            press: { key: "ArrowRight" },
            text: "Latin America and Caribbean, 7.09 - 4.87, with 1 outlier",
            count: 6
        },
        {
            press: { key: "ArrowDown" },
            text: "High, Latin America and Caribbean, 7.09",
            count: 1
        },
        {
            press: { key: "ArrowDown" },
            text: "Q3, Latin America and Caribbean, 6.66",
            count: 1
        },
        {
            press: { key: "ArrowDown" },
            text: "Median, Latin America and Caribbean, 6.13",
            count: 1
        },
        {
            press: { key: "ArrowDown" },
            text: "Mean, Latin America and Caribbean, 6.22",
            count: 1
        },
        {
            press: { key: "ArrowDown" },
            text: "Q1, Latin America and Caribbean, 5.8",
            count: 1
        },
        {
            press: { key: "ArrowDown" },
            text: "Low, Latin America and Caribbean, 4.87",
            count: 1
        },
        {
            press: { key: "ArrowDown" },
            text: "Outlier, Latin America and Caribbean, 4.03, 1 of 1",
            count: 1
        },
        {
            press: { key: "ArrowRight" },
            text: "Outlier, Latin America and Caribbean, 4.03, 1 of 1",
            count: 0
        },
        {
            press: { key: "ArrowLeft" },
            text: "Outlier, Latin America and Caribbean, 4.03, 1 of 1",
            count: 0
        },
        {
            press: { key: "ArrowDown" },
            text: "Outlier, Latin America and Caribbean, 4.03, 1 of 1",
            count: 0
        },
        {
            press: { key: "ArrowUp" },
            text: "Low, Latin America and Caribbean, 4.87",
            count: 1
        },
        {
            press: { key: "ArrowRight" },
            text: "North America, 7.1",
            count: 1
        },
        {
            press: { key: "ArrowDown" },
            text: "North America, 7.1",
            count: 0
        },
        {
            press: { key: "End" },
            text: "Southern Asia, 4.4",
            count: 1
        },
        {
            press: { key: "ArrowDown" },
            text: "Outlier, Southern Asia, 3.36, 1 of 2",
            count: 1
        },
        {
            press: { key: "ArrowRight" },
            text: "Southern Asia, 3, 2 of 2",
            count: 1
        },
        {
            press: { key: "ArrowLeft" },
            text: "Southern Asia, 3.36, 1 of 2",
            count: 1
        },
        {
            press: { shiftKey: true, key: "End" },
            text: "Southern Asia, 3.36, 1 of 2",
            count: 2
        },
        {
            press: { shiftKey: true, key: "End" },
            text: "Southern Asia, 3.36, 1 of 2",
            count: 1
        },
        {
            press: { shiftKey: true, key: "Home" },
            text: "Southern Asia, 3.36, 1 of 2",
            count: 2
        },
        {
            press: { shiftKey: true, key: "Home" },
            text: "Southern Asia, 3.36, 1 of 2",
            count: 1
        }
    ].forEach(({ press, text, count }) => {
        mockElement.dispatchEvent(new KeyboardEvent("keydown", press));
        jest.advanceTimersByTime(250);
        expect(mockElementCC.lastElementChild?.textContent?.trim()).toBe(text);
        expect(audioEngine.playCount).toBe(count);
        audioEngine.reset();
    });
});

test("Mean is skipped for boxes that do not provide it", () => {
    const mockElement = document.createElement("div");
    const mockElementCC = document.createElement("div");
    const { err } = c2mChart({
        type: "box",
        data: [data[0], data[1]],
        element: mockElement,
        cc: mockElementCC,
        audioEngine
    });
    expect(err).toBe(null);

    mockElement.dispatchEvent(new Event("focus"));
    mockElement.dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowRight" })
    );
    jest.advanceTimersByTime(250);
    audioEngine.reset();

    ["ArrowDown", "ArrowDown", "ArrowDown", "ArrowDown"].forEach((key) => {
        mockElement.dispatchEvent(new KeyboardEvent("keydown", { key }));
        jest.advanceTimersByTime(250);
        audioEngine.reset();
    });

    mockElement.dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowLeft" })
    );
    jest.advanceTimersByTime(250);
    expect(mockElementCC.lastElementChild?.textContent?.trim()).toBe(
        "0, 7.53 - 5.03"
    );
    expect(audioEngine.playCount).toBe(5);
    audioEngine.reset();
});

test("Large number of outliers", () => {
    const mockElement = document.createElement("div");
    const mockElementCC = document.createElement("div");
    const { err } = c2mChart({
        type: "box",
        title: "Test",
        data: [
            { x: 0, low: 1, q1: 2, median: 3, q3: 4, high: 5 },
            { x: 1, low: 1, q1: 2, median: 3, q3: 4, high: 5, outlier: [] },
            {
                x: 2,
                low: 1,
                q1: 2,
                median: 3,
                q3: 4,
                high: 5,
                outlier: [
                    50, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63, 64, 65, 66,
                    67, 68, 69, 71, 72, 73, 74, 75, 76, 77, 78, 79
                ]
            }
        ],
        axes: {
            y: {
                minimum: 0,
                maximum: 100
            }
        },
        element: mockElement,
        cc: mockElementCC,
        audioEngine
    });
    expect(err).toBe(null);

    mockElement.dispatchEvent(new Event("focus"));

    // Confirm that a summary was generated
    expect(mockElementCC.textContent?.length).toBeGreaterThan(10);

    [
        {
            press: { key: " " },
            text: "All, 0, 5 - 1",
            count: 5
        },
        {
            press: { key: "ArrowRight" },
            text: "1, 5 - 1",
            count: 5
        },
        {
            press: { key: "ArrowRight" },
            text: "2, 5 - 1, with 27 outliers",
            count: 5
        },
        {
            press: { key: "Home" },
            text: "0, 5 - 1",
            count: 5
        },
        {
            press: { key: "ArrowDown" },
            text: "High, 0, 5",
            count: 1
        },
        {
            press: { key: "ArrowDown" },
            text: "Q3, 0, 4",
            count: 1
        },
        {
            press: { key: "ArrowDown" },
            text: "Median, 0, 3",
            count: 1
        },
        {
            press: { key: "ArrowDown" },
            text: "Q1, 0, 2",
            count: 1
        },
        {
            press: { key: "ArrowDown" },
            text: "Low, 0, 1",
            count: 1
        },
        {
            press: { key: "ArrowDown" },
            text: "Low, 0, 1",
            count: 0
        },
        {
            press: { key: "ArrowRight" },
            text: "1, 1",
            count: 1
        },
        {
            press: { key: "ArrowDown" },
            text: "1, 1",
            count: 0
        },
        {
            press: { key: "ArrowRight" },
            text: "2, 1",
            count: 1
        },
        {
            press: { key: "ArrowDown" },
            text: "Outlier, 2, 50, 1 of 27",
            count: 1
        },
        {
            press: { ctrlKey: true, key: "ArrowRight" },
            text: "2, 54, 4 of 27",
            count: 1
        },
        {
            press: { key: "ArrowRight" },
            text: "2, 55, 5 of 27",
            count: 1
        },
        {
            press: { ctrlKey: true, key: "ArrowLeft" },
            text: "2, 52, 2 of 27",
            count: 1
        }
    ].forEach(({ press, text, count }) => {
        mockElement.dispatchEvent(new KeyboardEvent("keydown", press));
        jest.advanceTimersByTime(250);
        expect(mockElementCC.lastElementChild?.textContent?.trim()).toBe(text);
        expect(audioEngine.playCount).toBe(count);
        audioEngine.reset();
    });
});

test.each([
    { bounds: {}, audible: true },
    { bounds: { minimum: 10, maximum: 50 }, audible: false }
])("Outlier playback with y bounds $bounds", ({ bounds, audible }) => {
    const element = document.createElement("div");
    const cc = document.createElement("div");
    const engine = new MockAudioEngine();
    const box = { low: 10, q1: 20, median: 30, q3: 40, high: 50 };
    const { err } = c2mChart({
        type: "box",
        element,
        cc,
        audioEngine: engine,
        axes: { y: { ...bounds, format: (v) => "$" + v.toFixed(2) } },
        data: [
            { ...box, x: 0, outlier: [2, 95] },
            { ...box, x: 1 }
        ]
    });
    expect(err).toBeNull();
    const press = (key: string) => {
        engine.reset();
        element.dispatchEvent(new KeyboardEvent("keydown", { key }));
        jest.advanceTimersByTime(250);
    };
    element.dispatchEvent(new Event("focus"));
    press("Home");
    for (let i = 0; i < 5; i++) press("ArrowDown");
    press("ArrowDown");
    expect(engine.playCount).toBe(audible ? 1 : 0);
    if (audible) expect(engine.lastFrequency).toBeGreaterThan(0);
    expect(cc.lastElementChild.textContent.trim()).toBe(
        audible ? "Outlier, 0, $2.00, 1 of 2" : "Outlier, 0, too low, 1 of 2"
    );
    const lowPitch = engine.lastFrequency;
    press("ArrowRight");
    expect(engine.playCount).toBe(audible ? 1 : 0);
    if (audible) expect(engine.lastFrequency).toBeGreaterThan(lowPitch);
    expect(cc.lastElementChild.textContent.trim()).toBe(
        audible ? "0, $95.00, 2 of 2" : "0, too high, 2 of 2"
    );
});
