import { describeRows, listOf, percent, plural, } from "./chart-description";
export function describeRings(data, { formatValue, maxRows, rowLabel = "Ring", valueLabel = "Value" }) {
    const progress = (ring) => percent(ring.value, ring.maxValue);
    return describeRows({
        title: "Ring chart",
        rowLabel,
        columns: [
            { key: "value", label: valueLabel },
            { key: "goal", label: "Out of" },
            { key: "progress", label: "Progress" },
        ],
        rows: data.map((ring) => ({
            header: ring.label,
            cells: [
                formatValue(ring.value),
                formatValue(ring.maxValue),
                progress(ring),
            ],
        })),
        summary: data.length === 0
            ? "Ring chart with no data."
            : `Ring chart with ${plural(data.length, "ring")}. ${listOf(data.map((ring) => `${ring.label} ${progress(ring)}`))}.`,
        noun: "rings",
        maxRows,
    });
}
