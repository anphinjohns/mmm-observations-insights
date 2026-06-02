import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PinnedNoteProps {
  children: ReactNode;
  onClick?: () => void;
  rotation?: number;
  tint?: "cream" | "blue" | "sage" | "ochre";
  className?: string;
}

const tints: Record<string, string> = {
  cream: "bg-[oklch(0.97_0.02_85)]",
  blue: "bg-[oklch(0.92_0.04_235)]",
  sage: "bg-[oklch(0.92_0.04_145)]",
  ochre: "bg-[oklch(0.93_0.06_75)]",
};

export function PinnedNote({
  children,
  onClick,
  rotation = 0,
  tint = "cream",
  className,
}: PinnedNoteProps) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      style={{ rotate: `${rotation}deg` }}
      className={cn(
        "relative block w-full text-left p-7 cursor-pointer",
        "shadow-[0_18px_30px_-20px_oklch(0.22_0.02_60/0.4)]",
        tints[tint],
        className,
      )}
    >
      <span className="absolute -top-3 left-1/2 -translate-x-1/2 size-3 rounded-full bg-tape-red shadow-[0_2px_4px_oklch(0.22_0.02_60/0.4)] ring-2 ring-tape-red/40" />
      {children}
    </motion.button>
  );
}