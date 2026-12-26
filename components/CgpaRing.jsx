"use client";
import { RingChart } from "@/components/charts/ring-chart";
import { Ring } from "@/components/charts/ring";
import { site } from "@/data/site";

const data = [{ label: "CGPA", value: site.cgpa, maxValue: site.cgpaMax, color: "var(--chart-1)" }];

// The same number is already text on the card, so the ring stays out of the accessibility tree.
export default function CgpaRing() {
  return (
    <div aria-hidden="true">
      <RingChart data={data} size={148} strokeWidth={11} baseInnerRadius={56} padding={4} accessibility={false}>
        <Ring index={0} />
      </RingChart>
    </div>
  );
}
