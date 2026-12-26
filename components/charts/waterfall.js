/**
 * Waterfall layout for `BarChart`. Turns a list of changes into floating
 * range bars: each row gets the running total before it (`waterfallStart`),
 * after it (`waterfallEnd`), its kind and a fill. Render it with
 *
 * ```tsx
 * <Bar baseKey="waterfallStart" colorKey="waterfallColor" dataKey="waterfallEnd" />
 * ```
 *
 * Total rows (`row[totalKey]` truthy) draw from zero. A total with a value
 * sets the running total (an opening balance); a total without one shows the
 * running total so far (a subtotal or closing balance).
 */
export const WATERFALL_COLORS = {
    increase: "var(--chart-positive, var(--color-emerald-500))",
    decrease: "var(--chart-negative, var(--color-red-500))",
    total: "var(--chart-line-primary)",
};
function finiteNumber(value) {
    return typeof value === "number" && Number.isFinite(value)
        ? value
        : undefined;
}
export function waterfallData(data, { valueKey = "value", totalKey = "total", colors: colorsProp, } = {}) {
    const colors = { ...WATERFALL_COLORS, ...colorsProp };
    let running = 0;
    return data.map((item) => {
        const row = item;
        const value = finiteNumber(row[valueKey]);
        let start;
        let kind;
        if (row[totalKey]) {
            if (value !== undefined) {
                running = value;
            }
            start = 0;
            kind = "total";
        }
        else {
            start = running;
            running += value ?? 0;
            kind = (value ?? 0) < 0 ? "decrease" : "increase";
        }
        return {
            ...item,
            waterfallStart: start,
            waterfallEnd: running,
            waterfallKind: kind,
            waterfallColor: colors[kind],
        };
    });
}
