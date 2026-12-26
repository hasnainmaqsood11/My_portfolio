"use client";
import { memo, useDeferredValue, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, } from "react";
import { cn } from "@/lib/utils";
import { useChartConfig } from "./chart-config-context";
import { useStaticChartPreview } from "./static-chart-preview-context";
// Before any other effect of the same commit, so the explorer never calls the
// one from the render before. The server runs neither.
const useEarlyEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
/** Offers a chart's hover to its explorer. */
export function useChartPointAt(pointAtRef, pointAt) {
    useEarlyEffect(() => {
        if (!pointAtRef) {
            return;
        }
        pointAtRef.current = pointAt;
        return () => {
            pointAtRef.current = null;
        };
    }, [pointAtRef, pointAt]);
}
const numberFmt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const formatNumber = (value) => numberFmt.format(value);
const DEFAULT_MAX_ROWS = 100;
const subscribeNever = () => () => undefined;
const viewerTimeZone = () => undefined;
const serverTimeZone = () => "UTC";
/** The chart's own option wins over `ChartConfigProvider`'s, field by field. */
function useOptions(own) {
    const shared = useChartConfig().accessibility ?? true;
    const isStatic = useStaticChartPreview();
    if (isStatic || own === false || (own === undefined && shared === false)) {
        return null;
    }
    return {
        ...(typeof shared === "object" ? shared : null),
        ...(typeof own === "object" ? own : null),
    };
}
/**
 * The accessible half of a chart. Spread `rootProps` on the root, render
 * `layer` inside a `relative` box and `table` after the root. None of it takes
 * up space unless the visible table is asked for, and all of it renders on the
 * server, where the drawing still waits for a measured width.
 */
export function useChartAccessibility({ accessibility, describe, label: chartLabel, formatValue: chartFormat, isLoading = false, hasOwnExplorer = false, exploresByDefault = true, isStill = false, arrowSteps, startsAtEnd, onFocusChange, }) {
    const id = useId();
    const pointAtRef = useRef(null);
    const options = useOptions(accessibility);
    // Axis labels use the viewer's time zone, so the table does too. The server
    // doesn't know it, so it and the first render after it write UTC.
    const timeZone = useSyncExternalStore(subscribeNever, viewerTimeZone, serverTimeZone);
    const isHydrated = timeZone === undefined;
    const isOn = options !== null;
    const isDescribed = isOn && !isLoading;
    // Keyed on the fields, so an inline `accessibility={{ … }}` is as good as a
    // stable one.
    const names = options?.names ? JSON.stringify(options.names) : undefined;
    const { formatRow, formatValue = chartFormat ?? formatNumber, maxRows = DEFAULT_MAX_ROWS, rowKey, rowLabel, valueLabel, } = options ?? {};
    const description = useMemo(() => isDescribed
        ? describe({
            formatRow,
            formatValue,
            maxRows,
            names: names ? JSON.parse(names) : undefined,
            rowKey,
            rowLabel,
            timeZone,
            valueLabel,
        })
        : null, [
        describe,
        formatRow,
        formatValue,
        isDescribed,
        maxRows,
        names,
        rowKey,
        rowLabel,
        timeZone,
        valueLabel,
    ]);
    const shared = {
        isOn,
        layer: null,
        pointAtRef,
        table: null,
    };
    if (!options) {
        return { ...shared, rootProps: {} };
    }
    const label = options.label ?? chartLabel ?? description?.title;
    if (!(description && label)) {
        return {
            ...shared,
            rootProps: { "aria-busy": true, "aria-label": label, role: "figure" },
        };
    }
    const isToggled = options.table === "toggle";
    const canExplore = (options.explorer ?? exploresByDefault) &&
        !hasOwnExplorer &&
        !isStill &&
        description.pointCount > 1;
    const table = <DataTable description={description} label={label}/>;
    return {
        ...shared,
        rootProps: {
            "aria-describedby": `${id}-summary`,
            "aria-label": label,
            role: hasOwnExplorer ? "group" : "figure",
        },
        layer: (<HydrationSafe isHydrated={isHydrated}>
        {canExplore ? (<PointExplorer arrowSteps={arrowSteps} description={description} label={label} onFocusChange={onFocusChange} pointAtRef={pointAtRef} startsAtEnd={startsAtEnd}/>) : null}
        <div className="sr-only top-0 left-0" data-slot="chart-description">
          <p id={`${id}-summary`}>{options.summary ?? description.summary}</p>
          {isToggled ? null : table}
        </div>
      </HydrationSafe>),
        table: isToggled ? (<HydrationSafe isHydrated={isHydrated}>
        <TableToggle id={`${id}-table`} label={label}>
          {table}
        </TableToggle>
      </HydrationSafe>) : null,
    };
}
const KEEP_SERVER_HTML = { __html: "" };
/**
 * Chart data often depends on the clock, so the server's text and the browser's
 * can differ. React would throw the page away over that. Here it leaves the
 * server's text alone while hydrating, then swaps in the browser's.
 */
function HydrationSafe({ children, isHydrated, }) {
    if (isHydrated || typeof window === "undefined") {
        return (<div className="contents" key="text">
        {children}
      </div>);
    }
    return (<div className="contents" 
    // biome-ignore lint/security/noDangerouslySetInnerHtml: always empty; with the warning off, React keeps what the server sent
    dangerouslySetInnerHTML={KEEP_SERVER_HTML} key="hydrating" suppressHydrationWarning/>);
}
/**
 * A slider with nothing to see: screen readers, arrow keys and touch gestures
 * already know how to step one, and it reads out the point it lands on.
 */
function PointExplorer({ arrowSteps, description, label, onFocusChange, pointAtRef, startsAtEnd = false, }) {
    const [index, setIndex] = useState(null);
    const [isFocused, setIsFocused] = useState(false);
    const last = description.pointCount - 1;
    const current = Math.min(index ?? (startsAtEnd ? last : 0), last);
    const text = description.describePoint(current);
    // Follows the text too: live data can change under a point that stays put.
    useEffect(() => {
        if (isFocused) {
            pointAtRef.current?.(current);
        }
    }, [isFocused, current, text, pointAtRef]);
    const changeFocus = (next) => {
        setIsFocused(next);
        onFocusChange?.(next);
        if (!next) {
            pointAtRef.current?.(null);
        }
    };
    const handleKeyDown = (event) => {
        if (event.key === "Escape") {
            pointAtRef.current?.(null);
            return;
        }
        const step = arrowSteps?.[event.key];
        if (step !== undefined) {
            event.preventDefault();
            setIndex(Math.max(0, Math.min(last, current + step)));
        }
    };
    return (<>
      <input aria-label={`Explore ${label}`} aria-valuetext={text} className="sr-only top-0 left-0" data-slot="chart-explorer" max={last} min={0} onBlur={() => changeFocus(false)} onChange={(event) => setIndex(Number(event.target.value))} onFocus={() => changeFocus(true)} onKeyDown={handleKeyDown} step={1} type="range" value={current}/>
      {isFocused ? (<span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-lg ring-2 ring-ring/60"/>) : null}
    </>);
}
const FOCUS_RING = "outline-none focus-visible:ring-2 focus-visible:ring-ring/60";
/**
 * A collapsed table stays in the accessibility tree, so the button only changes
 * what sighted people see.
 */
function TableToggle({ children, id, label, }) {
    const [isOpen, setIsOpen] = useState(false);
    // A scrollable region has to be focusable to scroll it by keyboard.
    const regionProps = isOpen
        ? { "aria-label": `${label}, data table`, role: "region", tabIndex: 0 }
        : undefined;
    return (<div className="relative mt-3" data-slot="chart-table">
      <button aria-controls={id} aria-expanded={isOpen} className={cn("rounded-md text-muted-foreground text-sm underline-offset-4 hover:text-foreground hover:underline", FOCUS_RING)} onClick={() => setIsOpen((open) => !open)} type="button">
        {isOpen ? "Hide table" : "View as table"}
      </button>
      <div className={isOpen
            ? cn("mt-3 max-h-80 overflow-auto rounded-lg border", FOCUS_RING)
            : "sr-only"} id={id} {...regionProps}>
        {children}
      </div>
    </div>);
}
const DataTable = memo(function DataTable({ description, label, }) {
    // Rows can wait: streaming data shouldn't cost the drawing its frames.
    const { columns, note, rowLabel, rows } = useDeferredValue(description);
    return (<table className="w-full border-collapse text-sm tabular-nums">
      <caption className={note
            ? "border-b px-3 py-2 text-left text-muted-foreground text-xs"
            : "sr-only"}>
        <span className="sr-only">{label}. </span>
        {note}
      </caption>
      <thead>
        <tr className="border-b text-muted-foreground">
          <th className="px-3 py-2 text-left font-normal" scope="col">
            {rowLabel}
          </th>
          {columns.map((column) => (<th className="px-3 py-2 text-right font-normal" key={column.key} scope="col">
              {column.label}
            </th>))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (<tr className="border-b last:border-0" key={row.index}>
            <th className="px-3 py-1.5 text-left font-normal" scope="row">
              {row.header}
            </th>
            {row.cells.map((cell, at) => (<td className="px-3 py-1.5 text-right" key={columns[at]?.key}>
                {cell}
              </td>))}
          </tr>))}
      </tbody>
    </table>);
});
