"use client";
import { useEffect, useState } from "react";

const built = new Date().getFullYear();

/** The site is prebuilt, so the year is checked again in the visitor's browser. */
export default function Year() {
  const [year, setYear] = useState(built);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year}</span>;
}
