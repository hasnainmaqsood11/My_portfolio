"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const CgpaRingChart = dynamic(() => import("./CgpaRing"), { ssr: false });
const SkillsBarChart = dynamic(() => import("./SkillsChart"), { ssr: false });

/** Downloads and draws a chart only when it is about to be seen. */
function WhenNear({ children, className }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "80px 0px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={className}>{near && children}</div>;
}

export const CgpaRing = () => <WhenNear className="ring-slot"><CgpaRingChart /></WhenNear>;
export const SkillsChart = (props) => <WhenNear className="bars-slot"><SkillsBarChart {...props} /></WhenNear>;
