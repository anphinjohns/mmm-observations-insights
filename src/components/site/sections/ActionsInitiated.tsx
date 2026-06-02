import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SectionHeader } from "../SectionHeader";
import { actions } from "@/content/actions";

export function ActionsInitiated() {
  return (
    <section id="actions" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          number="06"
          tag="Actions Initiated"
          title="Early actions, ongoing work."
          intro="These activities focus on building understanding, gathering context, and supporting more informed discussions around the workflow."
        />
        <div className="paper-card relative p-10 sm:p-14">
          <span className="absolute -top-4 left-12 h-7 w-32 -rotate-2 bg-tape-red/70" />
          <span className="absolute -top-4 right-12 h-7 w-24 rotate-3 bg-ochre/50" />
          <div className="font-hand text-3xl text-tape-red mb-2">to-do, in progress</div>
          <div className="text-xs uppercase tracking-[0.25em] text-ink-soft mb-8">Field worksheet</div>
          <ul className="space-y-5">
            {actions.map((a, i) => (
              <motion.li
                key={a.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-5 items-start border-b border-dashed border-ink/15 pb-5 last:border-0"
              >
                <span className="mt-1 size-7 border-2 border-ink flex items-center justify-center -rotate-3 bg-paper shrink-0">
                  <Check className="size-4 text-tape-red" strokeWidth={3} />
                </span>
                <div className="flex-1">
                  <h3 className="font-serif text-2xl text-ink leading-tight mb-1">{a.title}</h3>
                  <p className="text-ink-soft leading-relaxed">{a.summary}</p>
                  <p className="text-sm text-ink-soft/80 italic mt-1">{a.body[0]}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}