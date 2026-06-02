import { motion } from "framer-motion";
import { Star, ScribbleCircle, Sticker } from "../Doodles";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-8 relative">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="absolute -top-6 -left-2 text-ochre hidden sm:block"
          >
            <Star className="size-10" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex flex-wrap items-center gap-3 mb-8"
          >
            <span className="relative inline-block px-4 py-1.5 bg-tape-red/70 -rotate-2 font-hand text-lg text-ink">
              Production Observation
            </span>
            <span className="font-hand text-ink-soft text-xl">by Aphin</span>
          
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[clamp(3.5rem,11vw,11rem)] leading-[0.88] text-ink"
          >
            Observations
            <br />
            <span className="relative italic text-tape-red inline-block">
              &amp; Insights
              <ScribbleCircle delay={0.8} className="absolute -inset-x-4 -inset-y-4 text-ink/70 pointer-events-none" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-10 max-w-xl text-lg sm:text-xl text-ink-soft leading-relaxed"
          >
            Notes, conversations, and observations collected while working alongside the team.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-14 flex items-center gap-4 text-ink-soft"
          >
            <span className="font-hand text-2xl">scroll to explore</span>
            <svg width="80" height="20" viewBox="0 0 80 20" className="text-tape-red">
              <path d="M2 10 Q 20 2 40 10 T 78 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M70 5 L78 10 L70 15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </motion.div>
        </div>

        <div className="lg:col-span-4 relative h-[420px] hidden lg:block">
          <motion.div
            initial={{ opacity: 0, rotate: -8, y: 20 }}
            animate={{ opacity: 1, rotate: -6, y: [0, -8, 0] }}
            transition={{ opacity: { delay: 0.3 }, rotate: { delay: 0.3 }, y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 } }}
            className="paper-card absolute top-0 right-12 w-64 p-5"
          >
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 h-6 w-20 -rotate-3 bg-tape-red/70" />
            <div className="font-hand text-tape-red text-xl mb-1">field notebook</div>
            <p className="text-sm text-ink-soft leading-relaxed">
              Inside the workflow.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, rotate: 10, y: 40 }}
            animate={{ opacity: 1, rotate: 5, y: [0, 6, 0] }}
            transition={{ opacity: { delay: 0.45 }, rotate: { delay: 0.45 }, y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.4 } }}
            className="paper-card absolute top-44 right-0 w-56 p-5 bg-[oklch(0.93_0.06_75)]"
          >
            <span className="absolute -top-3 left-6 h-6 w-16 -rotate-6 bg-ochre/50" />
            <div className="font-hand text-tape-red text-sm uppercase tracking-wide mb-1">archive</div>
            <div className="font-hand text-2xl text-ink leading-tight">
             Magic Motion Media
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}