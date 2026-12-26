"use client";
import { createContext, useContext, useEffect, useRef } from "react";
export const ParticleRevealContext = createContext(null);
/**
 * Form a mark out of particles ahead of its own entry. Returns the seconds to
 * ADD to that entry's delay: 0 without `<ParticleReveal>`, under reduced
 * motion, or without WebGL.
 *
 *   const lead = useParticleMark({ kind: "pie", enabled: true, delay, … });
 *   const progress = useMountProgress(enterTransition, delay + lead, key);
 */
export function useParticleMark(options) {
    const context = useContext(ParticleRevealContext);
    const latest = useRef({ options, context });
    useEffect(() => {
        latest.current = { options, context };
    });
    const { kind, enabled, delay, replayKey } = options;
    const lead = context?.leadFor(kind) ?? 0;
    // The context is read through the ref: new settings must not restart the
    // particles alone, on top of a mark that has already entered.
    const active = context !== null && enabled;
    useEffect(() => {
        if (!active) {
            return;
        }
        return latest.current.context?.play({
            kind,
            delay,
            transition: latest.current.options.transition,
            spec: () => latest.current.options.spec(),
        });
    }, [active, kind, delay, lead, replayKey]);
    return lead;
}
