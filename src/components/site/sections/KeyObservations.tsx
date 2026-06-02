import { useState } from "react";
import { SectionHeader } from "../SectionHeader";
import { PinnedNote } from "../PinnedNote";
import { EditorialModal } from "../EditorialModal";
import { observations } from "@/content/observations";

const tints: ("cream" | "blue" | "sage" | "ochre")[] = ["cream", "ochre", "blue", "sage"];

export function KeyObservations() {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = observations.find((o) => o.id === openId);
  const related = open?.related?.map((id) => observations.find((o) => o.id === id)).filter(Boolean);

  return (
    <section id="observations" className="relative py-32 px-6 bg-paper-deep/40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="05"
          tag="Key Observations"
          title="What became visible over time.."
          intro="Collected over time through projects, conversations, and workflow reviews."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {observations.map((obs, i) => (
            <PinnedNote
              key={obs.id}
              rotation={((i % 5) - 2) * 1.2}
              tint={tints[i % tints.length]}
              onClick={() => setOpenId(obs.id)}
            >
              <div className="text-[10px] uppercase tracking-[0.25em] text-ink-soft mb-3">
                Observation · 0{i + 1}
              </div>
              <h3 className="text-xl font-serif leading-tight text-ink mb-3">{obs.title}</h3>
              <p className="font-hand text-base text-ink-soft leading-snug">{obs.summary}</p>
            </PinnedNote>
          ))}
        </div>
      </div>

      <EditorialModal open={!!open} onClose={() => setOpenId(null)}>
        {open && (
          <article>
            <div className="text-[11px] uppercase tracking-[0.3em] text-ink-soft mb-2">Pinned observation</div>
            <h3 className="text-4xl sm:text-5xl mb-6 leading-tight">{open.title}</h3>
            <p className="text-xl text-ink-soft italic font-serif mb-8 leading-snug">{open.summary}</p>
            <div className="space-y-4 text-ink leading-relaxed">
              {open.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            {related && related.length > 0 && (
              <div className="mt-10 border-t border-ink/15 pt-6">
                <div className="font-hand text-2xl text-ink mb-3">— Connected notes</div>
                <div className="flex flex-wrap gap-2">
                  {related.map(
                    (r) =>
                      r && (
                        <button
                          key={r.id}
                          onClick={() => setOpenId(r.id)}
                          className="px-4 py-2 bg-paper-deep hover:bg-ochre/30 transition-colors text-sm border border-ink/15"
                        >
                          {r.title} →
                        </button>
                      ),
                  )}
                </div>
              </div>
            )}
          </article>
        )}
      </EditorialModal>
    </section>
  );
}