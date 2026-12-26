"use client";
import { m, useReducedMotion } from "motion/react";
import { crossbar, finite, HOVER_TRANSITION, segment, useBarSlots, useRowFade, } from "./bar-slots";
import { chartCssVars, useChartStable } from "./chart-context";
import { dataMorphTransition, transitionWithDelay } from "./motion-utils";
/** Data changes with motion off. */
const SNAP = { duration: 0 };
/** The whisker line, grown out from its middle, and its end caps. */
function WhiskerLine({ animate, center, enterKey, isHorizontal, transition, lowPos, highPos, halfCap, strokeDasharray, }) {
    const mid = (lowPos + highPos) / 2;
    return (<>
      <m.line animate={segment(isHorizontal, center, lowPos, highPos)} initial={animate ? segment(isHorizontal, center, mid, mid) : false} key={`line-${enterKey}`} strokeDasharray={strokeDasharray || undefined} transition={transition}/>
      {halfCap > 0
            ? [lowPos, highPos].map((at, end) => {
                // Caps fade in on the reveal, then morph with the whisker.
                const cap = crossbar(isHorizontal, center, halfCap, at);
                return (<m.line animate={{ opacity: 1, ...cap }} initial={animate ? { opacity: 0, ...cap } : false} key={`cap-${end}-${enterKey}`} transition={transition}/>);
            })
            : null}
    </>);
}
/** Hollow dots for values beyond the whiskers. */
function OutlierDots({ animate, center, enterKey, isHorizontal, transition, values, valueScale, radius, strokeWidth, fill, }) {
    return values.map((value, i) => {
        const v = finite(value);
        if (v === undefined) {
            return null;
        }
        const at = valueScale(v) ?? 0;
        return (<m.circle animate={{ opacity: 1 }} cx={isHorizontal ? at : center} cy={isHorizontal ? center : at} fill={fill} initial={animate ? { opacity: 0 } : false} key={`outlier-${i}-${enterKey}`} r={radius} strokeWidth={Math.min(strokeWidth, radius)} transition={transition}/>);
    });
}
/**
 * Whiskers for `BarChart`: a line from `lowKey` to `highKey` on each bar, with
 * caps and optional outlier dots. Use it for error bars and confidence
 * intervals, or with `boxPlotData` for box plots. Children draw in order, so
 * put it before the `Bar` to tuck the line behind the box, or after it to
 * draw over the bar. Not drawn on stacked charts.
 */
export function BarWhisker({ lowKey, highKey, barKey, outliersKey, yAxisId, stroke = chartCssVars.foreground, colorKey, strokeWidth = 1.5, capWidth = 0.5, strokeDasharray, outlierRadius = 3, outlierFill = chartCssVars.background, fadedOpacity = 0.3, groupGap = 4, lane, animate = true, }) {
    const { enterTransition, revealEpoch = 0, isLoaded, yDomainTweenDuration, } = useChartStable();
    const reducedMotion = useReducedMotion();
    const layout = useBarSlots(barKey, groupGap, yAxisId, lane);
    const isFaded = useRowFade(layout?.seriesIndex ?? 0);
    if (!layout) {
        return null;
    }
    const { slots, isHorizontal, valueScale, staggerSeconds } = layout;
    // After the reveal, data changes morph with the bars (no stagger), or snap
    // when motion is off.
    const morphTransition = isLoaded
        ? (dataMorphTransition(yDomainTweenDuration, animate && !reducedMotion) ??
            SNAP)
        : null;
    return (<g data-bar-whisker={`${lowKey}-${highKey}`} pointerEvents="none">
      {slots.map(({ index, center, width, datum }) => {
            const low = finite(datum[lowKey]);
            const high = finite(datum[highKey]);
            const outliers = outliersKey ? datum[outliersKey] : undefined;
            const hasRange = low !== undefined && high !== undefined;
            const hasOutliers = Array.isArray(outliers) && outliers.length > 0;
            if (!(hasRange || hasOutliers)) {
                return null;
            }
            const rowColor = colorKey ? datum[colorKey] : undefined;
            const color = typeof rowColor === "string" ? rowColor : stroke;
            const transition = morphTransition ??
                transitionWithDelay(enterTransition, index * staggerSeconds);
            const enterKey = `${index}-${revealEpoch}`;
            return (<g color={color} key={index} opacity={isFaded(index) ? fadedOpacity : 1} stroke={color} strokeLinecap="round" strokeWidth={strokeWidth} style={{ transition: HOVER_TRANSITION }}>
            {hasRange ? (<WhiskerLine animate={animate} center={center} enterKey={enterKey} halfCap={(width * capWidth) / 2} highPos={valueScale(high) ?? 0} isHorizontal={isHorizontal} lowPos={valueScale(low) ?? 0} strokeDasharray={strokeDasharray} transition={transition}/>) : null}
            {hasOutliers ? (<OutlierDots animate={animate} center={center} enterKey={enterKey} fill={outlierFill} isHorizontal={isHorizontal} radius={outlierRadius} strokeWidth={strokeWidth} transition={transition} valueScale={valueScale} values={outliers}/>) : null}
          </g>);
        })}
    </g>);
}
BarWhisker.displayName = "BarWhisker";
/** Value keys `BarChart` adds to its domain so whiskers aren't clipped. */
BarWhisker.__barDomainKeys = (props) => [props.lowKey, props.highKey, props.outliersKey].filter((key) => Boolean(key));
BarWhisker.__barKey = (props) => props.barKey;
/**
 * A line across each bar at `valueKey`: the median of a box plot, a mean, or
 * a target. Not drawn on stacked charts.
 */
export function BarTick({ valueKey, barKey, yAxisId, stroke = chartCssVars.background, colorKey, strokeWidth = 2, strokeDasharray, width: widthFraction = 1, fadedOpacity = 0.3, groupGap = 4, lane, animate = true, }) {
    const { enterTransition, revealEpoch = 0, isLoaded, yDomainTweenDuration, } = useChartStable();
    const reducedMotion = useReducedMotion();
    const layout = useBarSlots(barKey, groupGap, yAxisId, lane);
    const isFaded = useRowFade(layout?.seriesIndex ?? 0);
    if (!layout) {
        return null;
    }
    const { slots, isHorizontal, valueScale, staggerSeconds } = layout;
    const morphTransition = isLoaded
        ? (dataMorphTransition(yDomainTweenDuration, animate && !reducedMotion) ??
            SNAP)
        : null;
    return (<g data-bar-tick={valueKey} pointerEvents="none">
      {slots.map(({ index, center, width, datum }) => {
            const value = finite(datum[valueKey]);
            if (value === undefined) {
                return null;
            }
            const rowColor = colorKey ? datum[colorKey] : undefined;
            const at = valueScale(value) ?? 0;
            const line = crossbar(isHorizontal, center, (width * widthFraction) / 2, at);
            return (<g key={index} opacity={isFaded(index) ? fadedOpacity : 1} style={{ transition: HOVER_TRANSITION }}>
            {/* Position is a Motion target too, so after the reveal the
                    tick morphs to new data with the bars. */}
            <m.line animate={{ opacity: 1, ...line }} initial={animate ? { opacity: 0, ...line } : false} key={`tick-${revealEpoch}`} stroke={typeof rowColor === "string" ? rowColor : stroke} strokeDasharray={strokeDasharray || undefined} strokeLinecap="butt" strokeWidth={strokeWidth} transition={morphTransition ??
                    transitionWithDelay(enterTransition, index * staggerSeconds)}/>
          </g>);
        })}
    </g>);
}
BarTick.displayName = "BarTick";
BarTick.__barDomainKeys = (props) => [props.valueKey];
BarTick.__barKey = (props) => props.barKey;
export default BarWhisker;
