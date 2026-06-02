import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type TapeColor = "beige" | "red" | "none";

interface TapeCardProps {
  children: ReactNode;
  onClick?: () => void;
  rotation?: number;
  tape?: TapeColor;
  tapePosition?: "top-left" | "top-right" | "top-center" | "both-top";
  className?: string;
}

export function TapeCard({
  children,
  onClick,
  rotation = 0,
  tape = "beige",
  tapePosition = "top-center",
  className,
}: TapeCardProps) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -4, rotate: rotation * 0.4 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      style={{ rotate: `${rotation}deg` }}
      className={cn(
        "paper-card relative block w-full text-left p-6 cursor-pointer group",
        className,
      )}
    >
      {tape !== "none" && <TapeStrip color={tape} position={tapePosition} />}
      <div className="relative">{children}</div>
    </motion.button>
  );
}

function TapeStrip({ color, position }: { color: TapeColor; position: TapeCardProps["tapePosition"] }) {
  const bg = color === "red" ? "bg-tape-red/70" : "bg-ochre/40";
  if (position === "both-top") {
    return (
      <>
        <span className={cn("absolute -top-3 left-6 h-6 w-16 -rotate-12", bg)} />
        <span className={cn("absolute -top-3 right-6 h-6 w-16 rotate-6", bg)} />
      </>
    );
  }
  const pos =
    position === "top-left"
      ? "-top-3 left-6 -rotate-6"
      : position === "top-right"
        ? "-top-3 right-6 rotate-6"
        : "-top-3 left-1/2 -translate-x-1/2 -rotate-3";
  return <span className={cn("absolute h-6 w-20", pos, bg)} />;
}