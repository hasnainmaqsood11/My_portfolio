/**
 * Seconds the solid marks wait for their particles. Never 0: charts read a
 * lead above 0 as "this mark forms from particles".
 */
export function particleLeadSeconds(settings) {
    return Math.max(1, settings.leadIn) / 1000;
}
/** Preset with the caller's knobs on top (`undefined` keeps the preset's value). */
export function mergeParticleSettings(preset, overrides) {
    const defined = Object.fromEntries(Object.entries(overrides).filter(([, value]) => value !== undefined));
    return { ...preset, ...defined };
}
