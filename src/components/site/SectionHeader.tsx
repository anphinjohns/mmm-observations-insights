import { motion } from "framer-motion";
import { Underline, Star } from "./Doodles";

interface SectionHeaderProps {
  number: string;
  tag: string;
  title: string;
  intro?: string;
}

export function SectionHeader({ number, tag, title, intro }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-14 max-w-3xl relative"
    >
      <Star className="absolute -top-6 -left-10 size-8 text-tape-red hidden sm:block animate-[spin_18s_linear_infinite]" />
      <div className="flex items-center gap-3 mb-4">
        <span className="font-hand text-2xl text-tape-red">— {number}</span>
        <span className="text-[11px] tracking-[0.22em] uppercase text-ink-soft border border-ink/20 px-3 py-1 rounded-full">
          {tag}
        </span>
      </div>
      <h2 className="text-5xl sm:text-7xl leading-[0.95] text-ink relative inline-block">
        {title}
        <Underline className="absolute left-0 -bottom-3 w-[60%] text-ochre" />
      </h2>
      {intro && (
        <p className="mt-6 text-lg text-ink-soft max-w-2xl leading-relaxed">{intro}</p>
      )}
    </motion.div>
  );
}