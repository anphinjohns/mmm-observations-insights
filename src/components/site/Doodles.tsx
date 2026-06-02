import { motion } from "framer-motion";

export function ScribbleCircle({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.svg
      viewBox="0 0 200 80"
      className={className}
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, delay, ease: "easeInOut" }}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <motion.path d="M20 40 C 20 15, 180 10, 185 40 C 188 65, 30 72, 18 45" />
    </motion.svg>
  );
}

export function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 16" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M2 8 Q 12 1 22 8 T 42 8 T 62 8 T 82 8 T 102 8 T 118 8" />
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 60" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M5 30 Q 30 5 60 30 T 90 35" />
      <path d="M82 28 L 92 36 L 82 44" />
    </svg>
  );
}

export function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="currentColor">
      <path d="M20 2 L23 16 L37 18 L26 27 L30 40 L20 33 L10 40 L14 27 L3 18 L17 16 Z" />
    </svg>
  );
}

export function Underline({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 240 14"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <motion.path d="M3 9 Q 60 1 120 7 T 237 6" />
    </motion.svg>
  );
}

export function Sticker({ children, className = "", rotation = -6 }: { children: React.ReactNode; className?: string; rotation?: number }) {
  return (
    <span
      className={`inline-block px-3 py-1 font-hand text-base bg-ochre/80 text-ink ${className}`}
      style={{ rotate: `${rotation}deg`, transform: `rotate(${rotation}deg)`, boxShadow: "2px 2px 0 oklch(0.22 0.02 60 / 0.25)" }}
    >
      {children}
    </span>
  );
}