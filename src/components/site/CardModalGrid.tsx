import { useState } from "react";
import { motion } from "framer-motion";
import { TapeCard } from "./TapeCard";
import { EditorialModal } from "./EditorialModal";
import type { Card } from "@/content/types";

interface CardModalGridProps {
  cards: Card[];
  columns?: 2 | 3 | 4;
  tapeColor?: "beige" | "red" | "mixed";
}

export function CardModalGrid({ cards, columns = 3, tapeColor = "mixed" }: CardModalGridProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = cards.find((c) => c.id === openId);

  const colsClass =
    columns === 4
      ? "md:grid-cols-3 lg:grid-cols-4"
      : columns === 3
        ? "md:grid-cols-2 lg:grid-cols-3"
        : "md:grid-cols-2";

  const tints = [
    "bg-[oklch(0.985_0.015_85)]",
    "bg-[oklch(0.93_0.04_75)]",
    "bg-[oklch(0.94_0.03_145)]",
    "bg-[oklch(0.94_0.03_235)]",
    "bg-[oklch(0.96_0.02_85)]",
  ];

  return (
    <>
      <div className={`grid grid-cols-1 ${colsClass} gap-8 sm:gap-10`}>
        {cards.map((card, i) => {
          const rot = ((i % 5) - 2) * 0.9;
          const tape: "beige" | "red" =
            tapeColor === "mixed" ? (i % 3 === 0 ? "red" : "beige") : tapeColor;
          return (
            <TapeCard
              key={card.id}
              rotation={rot}
              tape={tape}
              tapePosition={i % 2 === 0 ? "top-left" : "top-right"}
              onClick={() => setOpenId(card.id)}
              className={tints[i % tints.length]}
            >
              <div className="flex items-center justify-between mb-1">
                {card.tag && <span className="font-hand text-tape-red text-xl">{card.tag}</span>}
                <span className="font-hand text-ink/40 text-sm">№ 0{i + 1}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl mt-2 mb-3 leading-tight">{card.title}</h3>
              <p className="text-ink-soft text-sm leading-relaxed">{card.summary}</p>
              <motion.span
                className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ink/60 group-hover:text-tape-red transition-colors"
                whileHover={{ x: 4 }}
              >
                Open note
                <motion.span aria-hidden initial={{ x: 0 }} animate={{ x: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
                  →
                </motion.span>
              </motion.span>
            </TapeCard>
          );
        })}
      </div>
      <EditorialModal open={!!open} onClose={() => setOpenId(null)}>
        {open && (
          <article>
            {open.tag && (
              <span className="font-hand text-2xl text-tape-red">{open.tag}</span>
            )}
            <h3 className="text-4xl sm:text-5xl mt-2 mb-6 leading-tight">{open.title}</h3>
            <p className="text-xl text-ink-soft italic font-serif mb-8 leading-snug">
              {open.summary}
            </p>
            <div className="space-y-4 text-ink leading-relaxed">
              {open.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            {open.notes && open.notes.length > 0 && (
              <div className="mt-10 border-t border-ink/15 pt-6">
                <div className="font-hand text-2xl text-ink mb-3">— Field notes</div>
                <ul className="space-y-2">
                  {open.notes.map((n) => (
                    <li key={n} className="flex gap-3 text-ink-soft">
                      <span className="text-tape-red">✶</span>
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        )}
      </EditorialModal>
    </>
  );
}