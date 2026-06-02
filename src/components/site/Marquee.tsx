import { motion } from "framer-motion";

interface MarqueeProps {
  items: string[];
  tint?: "ink" | "red" | "ochre";
  reverse?: boolean;
}

export function Marquee({ items, tint = "ink", reverse = false }: MarqueeProps) {
  const bg =
    tint === "red" ? "bg-tape-red text-paper" : tint === "ochre" ? "bg-ochre text-ink" : "bg-ink text-paper";
  const doubled = [...items, ...items, ...items];
  return (
    <div className={`relative overflow-hidden ${bg} py-4 border-y border-ink/20`}>
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: reverse ? ["-33.33%", "0%"] : ["0%", "-33.33%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-12 font-serif text-3xl sm:text-4xl italic">
            {item}
            <span className="text-2xl opacity-60">✶</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}