import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Step = 1 | 2 | 3;

const dayOpts: { label: string; value: Step }[] = [
  { label: "1 Day", value: 1 },
  { label: "2 Days", value: 2 },
  { label: "3+ Days", value: 3 },
];
const camOpts: { label: string; value: Step }[] = [
  { label: "1–3", value: 1 },
  { label: "4–7", value: 2 },
  { label: "8+", value: 3 },
];
const hrOpts: { label: string; value: Step }[] = [
  { label: "< 15 hrs", value: 1 },
  { label: "15–35 hrs", value: 2 },
  { label: "35+ hrs", value: 3 },
];

export function LoadIndexExplorer() {
  const [days, setDays] = useState<Step>(2);
  const [cams, setCams] = useState<Step>(2);
  const [hrs, setHrs] = useState<Step>(2);

  const total = days + cams + hrs;
  const { label, toneVar, note } = useMemo(() => {
    if (total <= 4)
      return {
        label: "Light",
        toneVar: "var(--sage)",
        note: "Likely to fit within a sustainable editing rhythm without compression.",
      };
    if (total <= 6)
      return {
        label: "Medium",
        toneVar: "var(--ochre)",
        note: "Manageable, but sensitive to surrounding workload and revision behaviour.",
      };
    return {
      label: "Heavy",
      toneVar: "var(--tape-red)",
      note: "Carries operational weight beyond its visible event days. Worth pairing with recovery space.",
    };
  }, [total]);

  return (
    <div className="paper-card relative p-8 sm:p-12 mt-12">
      <span className="absolute -top-4 left-12 h-7 w-32 -rotate-3 bg-tape-red/70" />
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        <div className="flex-1 w-full">
          <span className="font-hand text-tape-red text-2xl">Load Index</span>
          <h3 className="text-3xl sm:text-4xl mt-2 mb-3 leading-tight">
            Project Complexity Index
          </h3>
          <p className="text-ink-soft leading-relaxed mb-8 max-w-xl">
            Projects are assigned before the wedding happens, so understanding workload in advance matters. Event days alone are not enough — session hours and camera count meaningfully shape editing pressure.
          </p>
          <SelectorRow label="Event Days" value={days} setValue={setDays} options={dayOpts} />
          <SelectorRow label="Cameras" value={cams} setValue={setCams} options={camOpts} />
          <SelectorRow label="Session Hours" value={hrs} setValue={setHrs} options={hrOpts} />
        </div>

        <div className="flex-1 w-full">
          <div className="bg-paper-deep p-8 relative">
            <span className="absolute -top-3 right-8 h-6 w-20 rotate-6 bg-ochre/40" />
            <div className="text-xs uppercase tracking-[0.25em] text-ink-soft mb-2">Index value</div>
            <div className="flex items-end gap-3">
              <motion.div
                key={total}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-serif text-8xl text-ink leading-none"
              >
                {total}
              </motion.div>
              <div className="text-ink-soft pb-2">/ 9</div>
            </div>

            <div className="mt-6 flex gap-1.5">
              {Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-3 flex-1 transition-colors duration-300",
                    i < total
                      ? total <= 4
                        ? "bg-sage"
                        : total <= 6
                          ? "bg-ochre"
                          : "bg-tape-red"
                      : "bg-ink/10",
                  )}
                />
              ))}
            </div>

            <div className="mt-8 flex items-center gap-4">
              <motion.div
                key={label}
                initial={{ scale: 0.9, opacity: 0, rotate: -8 }}
                animate={{ scale: 1, opacity: 1, rotate: -4 }}
                className="ink-stamp px-5 py-2 text-sm"
                style={{ borderColor: toneVar, color: toneVar }}
              >
                {label}
              </motion.div>
              <div className="font-hand text-2xl text-ink-soft">→ category</div>
            </div>

            <p className="mt-6 text-ink-soft leading-relaxed border-t border-ink/10 pt-5 text-sm">
              {note}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs">
            <Legend swatch="bg-sage" label="3–4 Light" />
            <Legend swatch="bg-ochre" label="5–6 Medium" />
            <Legend swatch="bg-tape-red" label="7–9 Heavy" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Legend({ swatch, label }: { swatch: string; label: string }) {
  return (
    <div className="flex items-center gap-2 justify-center">
      <span className={cn("size-3", swatch)} />
      <span className="text-ink-soft uppercase tracking-wider">{label}</span>
    </div>
  );
}

function SelectorRow({
  label,
  value,
  setValue,
  options,
}: {
  label: string;
  value: Step;
  setValue: (v: Step) => void;
  options: { label: string; value: Step }[];
}) {
  return (
    <div className="mb-6">
      <div className="flex items-baseline justify-between mb-2">
        <span className="font-serif text-xl text-ink">{label}</span>
        <span className="font-hand text-tape-red text-lg">+{value}</span>
      </div>
      <div className="flex gap-2">
        {options.map((opt) => {
          const active = value === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => setValue(opt.value)}
              className={cn(
                "flex-1 py-3 px-3 text-sm border-2 transition-all text-center",
                active
                  ? "bg-ink text-paper border-ink -translate-y-0.5"
                  : "bg-paper border-ink/20 text-ink-soft hover:border-ink/50 hover:text-ink",
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}