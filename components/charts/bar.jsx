"use client";
import { m, useReducedMotion } from "motion/react";
import { memo, useId, useMemo } from "react";
import { barDepthAndRise, barDepthMaxDepth } from "./bar-depth-geometry";
import { getBarValueLabelLayout, } from "./bar-value-label-layout";
import { chartCssVars, useChartHover, useChartStable, useSettledYScale, } from "./chart-context";
import { valueLabelFmt } from "./chart-formatters";
import { useChartLegendHover } from "./chart-legend-hover";
import { barDitherPath, resolveDither, } from "./dither/dither-core";
import { dataMorphTransition, transitionWithDelay } from "./motion-utils";
import { useDrawnKeys } from "./use-drawn-keys";
import { stackSegmentPosition } from "./y-domain-utils";
// ── Bar-depth perspective trim ───────────────────────────────────────────
// Uses the SHARED geometry (`bar-depth-geometry.ts`) so a
// `<Bar perspective>` front face lines up exactly with
// `<BarDepthBack>`'s lid — the formula lives in one place for both.
/** perspectiveRise for a positive bar whose visual top sits at `topY`.
 * Returns 0 for a dead-center bar or a dense chart (degenerate depth). */
function barDepthPerspectiveRise(barScale, bandWidth, barXAccessor, innerWidth, datum, topY, baselineY) {
    const centerX = innerWidth / 2;
    if (centerX <= 0) {
        return 0;
    }
    const step = barScale.step?.() ?? bandWidth;
    const maxDepth = barDepthMaxDepth(step, bandWidth);
    const bandX = barScale(barXAccessor(datum)) ?? 0;
    const cx = bandX + bandWidth / 2;
    const absOffset = Math.min(1, Math.abs((cx - centerX) / centerX));
    const naturalHeight = Math.abs(baselineY - topY);
    return barDepthAndRise(absOffset, naturalHeight, maxDepth).perspectiveRise;
}
/** Tint a colour for the solid layer under a dither. */
function ditherTint(color, tint) {
    if (tint <= 0 || color.startsWith("url(")) {
        return "transparent";
    }
    return `color-mix(in oklch, ${color} ${Math.round(tint * 100)}%, transparent)`;
}
function denseEdge(bar, growOrigin, isHorizontal) {
    if (isHorizontal) {
        return growOrigin <= bar.x + bar.width / 2 ? "right" : "left";
    }
    return growOrigin >= bar.y + bar.height / 2 ? "top" : "bottom";
}
function barLayers({ fill, pattern, insideStroke, insideStrokeWidth = 0, }) {
    const layers = [{ key: "fill", fill, inset: 0 }];
    if (pattern) {
        layers.push({ key: "pattern", fill: pattern, inset: 0 });
    }
    if (insideStrokeWidth > 0) {
        layers.push({
            key: "inside-stroke",
            fill: "none",
            stroke: insideStroke ?? fill,
            strokeWidth: insideStrokeWidth,
            inset: insideStrokeWidth / 2,
        });
    }
    return layers;
}
/**
 * A bar box as Motion values. `attrX` / `attrY` animate the rect's x / y
 * attributes; plain `x` / `y` become a CSS translate, which also moves the
 * rect's user space, so a `userSpaceOnUse` fill laid over the bar's final box
 * (`dither`, or a `pattern`) would slide with it while the bar grows and snap
 * back when the static bar takes over.
 */
function motionRect(rect) {
    return {
        attrX: rect.x,
        attrY: rect.y,
        width: rect.width,
        height: rect.height,
    };
}
/** A bar's box collapsed onto its grow origin (zero length). */
function collapsedBarBox(bar, isHorizontal) {
    return isHorizontal
        ? { x: bar.growOrigin, y: bar.y, width: 0, height: bar.height }
        : { x: bar.x, y: bar.growOrigin, width: bar.width, height: 0 };
}
function insetRect(rect, inset) {
    // Only the box: callers spread this onto a <rect>, so passing the whole
    // geometry through would leak its other fields (fill, index…) onto the DOM.
    if (inset === 0) {
        return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
    }
    return {
        x: rect.x + inset,
        y: rect.y + inset,
        width: Math.max(0, rect.width - inset * 2),
        height: Math.max(0, rect.height - inset * 2),
    };
}
function AnimatedBar({ x, y, width, height, fill, pattern, insideStroke, insideStrokeWidth, rx, ry, index, isFaded, animationType, fadedOpacity, staggerDelay, enterTransition, revealEpoch, isHorizontal, growOrigin, valueLabel, valueLabelColor, labelX, labelY, labelTransform, valueLabelClassName, }) {
    const enterAnim = transitionWithDelay(enterTransition, index * staggerDelay);
    const layers = barLayers({ fill, pattern, insideStroke, insideStrokeWidth });
    const label = valueLabel ? (<m.text animate={{ opacity: isFaded ? fadedOpacity : 1 }} className={valueLabelClassName} dominantBaseline="middle" fill={valueLabelColor} fontSize={12} fontWeight={600} initial={{ opacity: 0 }} textAnchor="middle" transform={labelTransform} transition={enterAnim} x={labelX} y={labelY}>
      {valueLabel}
    </m.text>) : null;
    if (animationType === "fade") {
        return (<g>
        <m.g animate={{
                opacity: isFaded ? fadedOpacity : 1,
                filter: "blur(0px)",
            }} initial={{ opacity: 0, filter: "blur(2px)" }} key={`fade-${index}-${revealEpoch}`} transition={enterAnim}>
          {layers.map((layer) => (<rect fill={layer.fill} key={layer.key} rx={Math.max(0, rx - layer.inset)} ry={Math.max(0, ry - layer.inset)} stroke={layer.stroke} strokeWidth={layer.strokeWidth} {...insetRect({ x, y, width, height }, layer.inset)}/>))}
        </m.g>
        {label}
      </g>);
    }
    const initial = isHorizontal
        ? { width: 0, height, x: growOrigin, y }
        : { width, height: 0, x, y: growOrigin };
    const target = isHorizontal
        ? { width, height, x, y }
        : { width, height, x, y };
    return (<g opacity={isFaded ? fadedOpacity : 1} style={{ transition: "opacity 0.15s ease-in-out" }}>
      {layers.map((layer) => (<m.rect animate={motionRect(insetRect(target, layer.inset))} fill={layer.fill} initial={motionRect(insetRect(initial, layer.inset))} key={`grow-${layer.key}-${index}-${revealEpoch}`} rx={Math.max(0, rx - layer.inset)} ry={Math.max(0, ry - layer.inset)} stroke={layer.stroke} strokeWidth={layer.strokeWidth} transition={enterAnim}/>))}
      {label}
    </g>);
}
const STATIC_BAR_STYLE = {
    cursor: "default",
    transition: "opacity 0.15s ease-in-out",
};
const STATIC_LABEL_STYLE = { transition: "opacity 0.15s ease-in-out" };
/**
 * Bar after the enter animation (or with animation off). Memoized on its
 * geometry object + opacity, so a hover only re-renders the bars whose fade
 * state changed instead of every bar in the series. Data changes morph the
 * box with Motion (attribute animation, no React re-render per frame).
 */
const StaticBar = memo(function StaticBar({ geometry, fill, pattern, insideStroke, insideStrokeWidth, opacity, valueLabelColor, valueLabelClassName, morphTransition, enterFrom, }) {
    return (<g>
      <g opacity={opacity} style={STATIC_BAR_STYLE}>
        {barLayers({ fill, pattern, insideStroke, insideStrokeWidth }).map((layer) => {
            const rx = Math.max(0, geometry.rx - layer.inset);
            if (morphTransition) {
                return (<m.rect animate={motionRect(insetRect(geometry, layer.inset))} fill={layer.fill} initial={enterFrom
                        ? motionRect(insetRect(enterFrom, layer.inset))
                        : false} key={layer.key} rx={rx} ry={rx} stroke={layer.stroke} strokeWidth={layer.strokeWidth} transition={morphTransition}/>);
            }
            return (<rect fill={layer.fill} key={layer.key} rx={rx} ry={rx} stroke={layer.stroke} strokeWidth={layer.strokeWidth} {...insetRect(geometry, layer.inset)}/>);
        })}
      </g>
      {geometry.valueLabel && morphTransition ? (<m.text animate={{ attrX: geometry.labelX, attrY: geometry.labelY }} className={valueLabelClassName} dominantBaseline="middle" fill={valueLabelColor} fontSize={12} fontWeight={600} initial={false} opacity={opacity} style={STATIC_LABEL_STYLE} textAnchor="middle" transform={geometry.labelTransform} transition={morphTransition}>
          {geometry.valueLabel}
        </m.text>) : null}
      {geometry.valueLabel && !morphTransition ? (<text className={valueLabelClassName} dominantBaseline="middle" fill={valueLabelColor} fontSize={12} fontWeight={600} opacity={opacity} style={STATIC_LABEL_STYLE} textAnchor="middle" transform={geometry.labelTransform} x={geometry.labelX} y={geometry.labelY}>
          {geometry.valueLabel}
        </text>) : null}
    </g>);
});
const BarInner = memo(function BarInner({ dataKey, yAxisId, baseKey, colorKey, fill = chartCssVars.linePrimary, stroke, pattern, insideStrokeWidth = 0, insideStroke, lineCap = "round", animate = true, animationType = "grow", fadedOpacity = 0.3, staggerDelay, stackGap = 0, groupGap = 4, perspective = false, minBarHeight = 0, showValue = false, valueLabelFormatter = valueLabelFmt, valueLabelColor = "white", valueLabelOrientation = "auto", valueLabelPosition = "center", valueLabelClassName, dither, barScale, bandWidth, barXAccessor, }) {
    const { data, innerHeight, innerWidth, isLoaded, lines, orientation, stacked, stackOffsets, animationDuration, enterTransition, revealEpoch = 0, yDomainTweenDuration, } = useChartStable();
    const { hoveredBarIndex = null } = useChartHover();
    const reducedMotion = useReducedMotion();
    // Calculate stagger delay automatically if not provided
    // Total animation duration is ~1200ms, with 40% for stagger spread and 60% for bar animation
    const totalAnimDuration = animationDuration || 1100;
    const staggerSpread = totalAnimDuration * 0.4; // 40% of time for stagger spread
    const calculatedStaggerDelay = staggerDelay ?? (data.length > 1 ? staggerSpread / 1000 / data.length : 0);
    const uniqueId = useId();
    const isHorizontal = orientation === "horizontal";
    // Find the index of this bar series among all bar series
    const { hoveredIndex: legendHoveredIndex } = useChartLegendHover();
    const seriesIndex = useMemo(() => {
        const idx = lines.findIndex((l) => l.dataKey === dataKey);
        return idx >= 0 ? idx : 0;
    }, [lines, dataKey]);
    const seriesConfig = lines[seriesIndex];
    // Bars are laid out on the settled (target) value scale and morph there
    // with Motion while the grid / axis tween the live scale, so a data change
    // does not re-target every bar on every tween frame.
    const valueScale = useSettledYScale(yAxisId ?? seriesConfig?.yAxisId);
    const settledChartYScale = useSettledYScale();
    const isLegendDimmed = legendHoveredIndex !== null && legendHoveredIndex !== seriesIndex;
    const lineKeys = useMemo(() => lines.map((l) => l.dataKey), [lines]);
    const seriesCount = lines.length;
    const isLastSeries = seriesIndex === seriesCount - 1;
    // Calculate the width for each bar within a group (for non-stacked)
    const barWidth = useMemo(() => {
        if (!bandWidth || seriesCount === 0) {
            return 0;
        }
        if (stacked) {
            // Stacked bars use full band width
            return bandWidth;
        }
        // Leave a gap between grouped bars (controlled by groupGap prop)
        const effectiveGroupGap = seriesCount > 1 ? groupGap : 0;
        return (bandWidth - effectiveGroupGap * (seriesCount - 1)) / seriesCount;
    }, [bandWidth, seriesCount, stacked, groupGap]);
    // Calculate corner radius based on lineCap. Perspective bars force a flat
    // top (radius 0) so the 3D lid from `<BarDepthBack>` meets the bar with no
    // gap — rounded corners would leave a wedge, so `perspective` overrides it.
    const cornerRadius = useMemo(() => {
        if (perspective) {
            return 0;
        }
        if (typeof lineCap === "number") {
            return lineCap;
        }
        if (lineCap === "round" && barWidth) {
            return Math.min(barWidth / 2, 8);
        }
        return 0;
    }, [lineCap, barWidth, perspective]);
    // Hover-independent geometry: recomputed on data / layout changes only.
    const geometries = useMemo(() => {
        const result = [];
        const scale = isHorizontal ? settledChartYScale : valueScale;
        const zeroX = isHorizontal ? (scale(0) ?? 0) : 0;
        const zeroY = isHorizontal ? 0 : (scale(0) ?? innerHeight);
        const effectiveGroupGap = seriesCount > 1 ? groupGap : 0;
        // Apply rounded corners:
        // - For non-stacked: always apply
        // - For stacked with gap: apply to all bars
        // - For stacked without gap: only apply to the last series
        const applyRounding = !stacked || stackGap > 0 || isLastSeries;
        const effectiveRx = applyRounding ? cornerRadius : 0;
        const isRange = Boolean(baseKey) && !stacked;
        for (let i = 0; i < data.length; i++) {
            const d = data[i];
            const value = d[dataKey];
            if (typeof value !== "number" || !Number.isFinite(value)) {
                continue;
            }
            const categoryValue = barXAccessor(d);
            const bandPos = barScale(categoryValue) ?? 0;
            // Range bars start at their own base; everything else at zero.
            const base = isRange && baseKey ? d[baseKey] : undefined;
            const basePos = typeof base === "number" && Number.isFinite(base)
                ? (scale(base) ?? undefined)
                : undefined;
            const baseX = basePos ?? zeroX;
            const baseY = basePos ?? zeroY;
            let x = 0;
            let y = 0;
            let barHeight;
            let barW;
            if (isHorizontal) {
                // Horizontal bars: category on y-axis, value on x-axis
                const valuePos = scale(value) ?? 0;
                barW = valuePos; // Width is the value position (grows from left)
                barHeight = barWidth;
                if (stacked && stackOffsets) {
                    const offset = stackOffsets.get(i)?.get(dataKey) ?? 0;
                    const startX = scale(offset) ?? zeroX;
                    const endX = scale(offset + value) ?? zeroX;
                    const { index: stackIndex, isLast } = stackSegmentPosition(d, lineKeys, dataKey);
                    const trim = !isLast && stackGap > 0 ? stackGap : 0;
                    barW = Math.max(0, Math.abs(endX - startX) - trim);
                    // Positive segments shift right by one gap per preceding positive
                    // segment and lose `stackGap` at the far end (unchanged from the
                    // positive-only layout); negative segments mirror that leftward.
                    x =
                        value >= 0
                            ? startX + stackIndex * stackGap
                            : startX - stackIndex * stackGap - barW;
                }
                else {
                    // Grow from the zero line (or the range base) in either direction
                    // (zeroX is 0 for non-negative data).
                    x = Math.min(valuePos, baseX);
                    barW = Math.abs(valuePos - baseX);
                }
                y = stacked
                    ? bandPos
                    : bandPos + seriesIndex * (barWidth + effectiveGroupGap);
            }
            else {
                // Vertical bars: category on x-axis, value on y-axis
                // Measure from the zero line (not the plot floor) so negative
                // values grow downward. For non-negative data zeroY === innerHeight.
                const valuePos = scale(value) ?? 0;
                barHeight = Math.abs(baseY - valuePos);
                barW = barWidth;
                if (stacked && stackOffsets) {
                    const offset = stackOffsets.get(i)?.get(dataKey) ?? 0;
                    const offsetY = scale(offset) ?? zeroY;
                    const { index: stackIndex, isLast } = stackSegmentPosition(d, lineKeys, dataKey);
                    const trim = !isLast && stackGap > 0 ? stackGap : 0;
                    // Segment length (equal to the offset-to-end span on a linear
                    // scale), measured from zero so positive-only stacks keep the
                    // exact numbers of the old layout.
                    const fullHeight = Math.abs(zeroY - valuePos);
                    barHeight = Math.max(0, fullHeight - trim);
                    // Positive segments shift up by one gap per preceding positive
                    // segment and lose `stackGap` at the base (unchanged from the
                    // positive-only layout); negative segments mirror that downward.
                    y =
                        value >= 0
                            ? offsetY - fullHeight - stackIndex * stackGap
                            : offsetY + fullHeight + stackIndex * stackGap - barHeight;
                }
                else {
                    y = Math.min(valuePos, baseY);
                }
                x = stacked
                    ? bandPos
                    : bandPos + seriesIndex * (barWidth + effectiveGroupGap);
                // Minimum visible height — floor short/zero non-stacked bars so a
                // zero-value data point still reads as a tiny bar instead of
                // vanishing. Grows up from the zero line. Non-negative only, to
                // match bar-depth's floor. Floored bars skip the perspective trim
                // (sub-pixel on a 3px bar; keeps the front aligned with bar-depth,
                // which also skips trim for floored bars).
                let isFloored = false;
                if (!(stacked || isRange) &&
                    minBarHeight > 0 &&
                    value >= 0 &&
                    barHeight < minBarHeight) {
                    barHeight = minBarHeight;
                    y = zeroY - minBarHeight;
                    isFloored = true;
                }
                // Perspective trim — shrink the topmost positive bar's front-face
                // top down by its perspective rise so it meets `<BarDepthBack>`'s
                // lid back edge. Stacked: only the last (topmost) series; grouped or
                // single: every positive bar. Clamped to `barHeight - 1` so very
                // short bars keep a positive height (matches bar-depth's clamp).
                if (perspective &&
                    !isRange &&
                    value > 0 &&
                    !isFloored &&
                    (!stacked || isLastSeries)) {
                    const rise = barDepthPerspectiveRise(barScale, bandWidth, barXAccessor, innerWidth, d, y, zeroY);
                    const trim = Math.min(rise, Math.max(0, barHeight - 1));
                    y += trim;
                    barHeight -= trim;
                }
            }
            let labelX = 0;
            let labelY = 0;
            let labelTransform;
            let valueLabel;
            if (showValue) {
                const text = valueLabelFormatter(value);
                const labelLayout = getBarValueLabelLayout({
                    x,
                    y,
                    width: barW,
                    height: barHeight,
                    labelWidth: text.length * 7.2,
                    isHorizontal,
                    orientation: valueLabelOrientation,
                    position: valueLabelPosition,
                });
                labelX = labelLayout.x;
                labelY = labelLayout.y;
                labelTransform = labelLayout.rotated
                    ? `rotate(-90 ${labelLayout.x} ${labelLayout.y})`
                    : undefined;
                valueLabel = labelLayout.fits ? text : undefined;
            }
            let growOrigin = baseY;
            if (isHorizontal) {
                if (stacked) {
                    // Grow from the segment's inner edge (towards zero).
                    growOrigin = value < 0 ? x + barW : x;
                }
                else {
                    growOrigin = baseX;
                }
            }
            else if (stacked && value < 0) {
                growOrigin = y;
            }
            const rowFill = colorKey ? d[colorKey] : undefined;
            result.push({
                // Use categoryValue as key since it's the unique identifier from data
                key: `bar-${categoryValue}`,
                index: i,
                x,
                y,
                width: barW,
                height: barHeight,
                rx: effectiveRx,
                growOrigin,
                fill: typeof rowFill === "string" && rowFill ? rowFill : undefined,
                valueLabel,
                labelX,
                labelY,
                labelTransform,
            });
        }
        return result;
    }, [
        bandWidth,
        barScale,
        barWidth,
        barXAccessor,
        baseKey,
        settledChartYScale,
        colorKey,
        cornerRadius,
        data,
        dataKey,
        groupGap,
        innerHeight,
        innerWidth,
        isHorizontal,
        isLastSeries,
        lineKeys,
        minBarHeight,
        perspective,
        seriesCount,
        seriesIndex,
        showValue,
        stackGap,
        stackOffsets,
        stacked,
        valueLabelFormatter,
        valueLabelOrientation,
        valueLabelPosition,
        valueScale,
    ]);
    const animating = animate && !isLoaded;
    // Memoized: `StaticBar` is memoized on its props, so a fresh transition
    // object per render would re-render every bar on hover.
    const morphTransition = useMemo(() => dataMorphTransition(yDomainTweenDuration, animate && !reducedMotion), [animate, reducedMotion, yDomainTweenDuration]);
    // A bar whose category shows up after the reveal grows from its origin
    // instead of popping in.
    const barKeys = useMemo(() => geometries.map((bar) => bar.key), [geometries]);
    const drawnKeys = useDrawnKeys(barKeys);
    const ditherConfig = useMemo(() => resolveDither(dither), [dither]);
    const ditherFrom = typeof dither === "object" ? dither.from : undefined;
    const ditherTo = typeof dither === "object" ? dither.to : undefined;
    const ditherIdBase = `bar-dither-${uniqueId.replace(/:/g, "")}`;
    const ditherDefs = useMemo(() => {
        if (!ditherConfig) {
            return null;
        }
        return geometries.map((bar) => {
            const rect = {
                x: bar.x,
                y: bar.y,
                width: bar.width,
                height: bar.height,
            };
            const d = barDitherPath({ ...rect, dense: denseEdge(rect, bar.growOrigin, isHorizontal) }, {
                cell: ditherConfig.cell,
                gap: ditherConfig.gap,
                gamma: ditherConfig.gamma,
                matrix: ditherConfig.matrix,
                from: ditherFrom,
                to: ditherTo,
            });
            const base = bar.fill ?? fill;
            const ink = ditherConfig.color ??
                (base.startsWith("url(") ? (stroke ?? chartCssVars.linePrimary) : base);
            // The tile is the bar's own box, with the cells drawn from its top-left
            // (`barDitherPath` is bar-local), so the dither travels with the bar —
            // stacked segments rise from the baseline into place — instead of
            // staying at the final box while the bar moves under it.
            return (<pattern data-slot="bar-dither" height={1} id={`${ditherIdBase}-${bar.index}`} key={bar.key} patternUnits="objectBoundingBox" width={1} x={0} y={0}>
          <path d={d} fill={ink} shapeRendering="crispEdges"/>
        </pattern>);
        });
    }, [
        ditherConfig,
        ditherFrom,
        ditherTo,
        ditherIdBase,
        fill,
        geometries,
        isHorizontal,
        stroke,
    ]);
    const barPaint = (bar) => {
        const base = bar.fill ?? fill;
        if (!ditherConfig) {
            return { fill: base, pattern };
        }
        return {
            fill: ditherTint(base, ditherConfig.tint),
            pattern: `url(#${ditherIdBase}-${bar.index})`,
        };
    };
    return (<g className={`bar-series-${uniqueId}`}>
      {ditherDefs}
      {geometries.map((bar) => {
            const paint = barPaint(bar);
            const isFaded = (hoveredBarIndex !== null && hoveredBarIndex !== bar.index) ||
                isLegendDimmed;
            if (animating) {
                return (<AnimatedBar animationType={animationType} enterTransition={enterTransition} fadedOpacity={fadedOpacity} fill={paint.fill} growOrigin={bar.growOrigin} height={bar.height} index={bar.index} insideStroke={insideStroke ?? bar.fill ?? stroke} insideStrokeWidth={insideStrokeWidth} isFaded={isFaded} isHorizontal={isHorizontal} key={bar.key} labelTransform={bar.labelTransform} labelX={bar.labelX} labelY={bar.labelY} pattern={paint.pattern} revealEpoch={revealEpoch} rx={bar.rx} ry={bar.rx} staggerDelay={calculatedStaggerDelay} valueLabel={bar.valueLabel} valueLabelClassName={valueLabelClassName} valueLabelColor={valueLabelColor} width={bar.width} x={bar.x} y={bar.y}/>);
            }
            // Static bar after animation completes
            return (<StaticBar enterFrom={morphTransition && drawnKeys && !drawnKeys.has(bar.key)
                    ? collapsedBarBox(bar, isHorizontal)
                    : undefined} fill={paint.fill} geometry={bar} insideStroke={insideStroke ?? bar.fill ?? stroke} insideStrokeWidth={insideStrokeWidth} key={bar.key} morphTransition={morphTransition} opacity={isFaded ? fadedOpacity : 1} pattern={paint.pattern} valueLabelClassName={valueLabelClassName} valueLabelColor={valueLabelColor}/>);
        })}
    </g>);
});
export function Bar(props) {
    const { barScale, bandWidth, barXAccessor } = useChartStable();
    if (!(barScale && bandWidth && barXAccessor)) {
        console.warn("Bar component must be used within a BarChart");
        return null;
    }
    return (<BarInner {...props} bandWidth={bandWidth} barScale={barScale} barXAccessor={barXAccessor}/>);
}
Bar.displayName = "Bar";
export default Bar;
