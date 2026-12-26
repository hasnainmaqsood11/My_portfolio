import {
  ArrowUp, ArrowUpRight, Award, BookOpen, BrainCircuit, CalendarDays, Check, ChevronLeft, ChevronRight, Code2,
  Copy, Download, Eye, GraduationCap, Languages, Mail, MapPin, Menu, MessageCircle, MousePointerClick, Radio,
  Rocket, ScanEye, Send, X,
} from "lucide-react";

const LINE = {
  up: ArrowUp, external: ArrowUpRight, award: Award, book: BookOpen, network: BrainCircuit, calendar: CalendarDays,
  check: Check, left: ChevronLeft, right: ChevronRight, code: Code2, copy: Copy, download: Download, eye: Eye,
  cap: GraduationCap, language: Languages, mail: Mail, pin: MapPin, menu: Menu, chat: MessageCircle,
  pointer: MousePointerClick, live: Radio, rocket: Rocket, vision: ScanEye, send: Send, close: X,
};

// Brand marks that Lucide doesn't include.
const BRAND = {
  github:
    "M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .6 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z",
  whatsapp:
    "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.2-.2-.4-.3Z",
};

export default function Icon({ name, size = 20 }) {
  if (name === "instagram") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r=".9" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (BRAND[name]) {
    return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={BRAND[name]} /></svg>;
  }
  const Line = LINE[name];
  return Line ? <Line size={size} strokeWidth={1.6} aria-hidden="true" /> : null;
}
