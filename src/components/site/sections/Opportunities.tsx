import { SectionHeader } from "../SectionHeader";
import { CardModalGrid } from "../CardModalGrid";
import { opportunities } from "@/content/opportunities";

export function Opportunities() {
  return (
    <section id="opportunities" className="relative py-32 px-6 bg-paper-deep/40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="07"
          tag="Worth Exploring"
          title="Areas worth exploring"
          intro="These observations highlight areas that may be worth exploring, discussing, and refining over time."
        />
        <CardModalGrid cards={opportunities} columns={3} tapeColor="mixed" />
        <div className="mt-24 text-center max-w-2xl mx-auto">
          <div className="font-hand text-3xl text-tape-red mb-3">— end of archive</div>
          <p className="text-ink-soft leading-relaxed">
            Thank you for taking the time to go through this.
          </p>
          <p className="text-ink-soft leading-relaxed mt-4">
            A collection of conversations, ideas, and patterns that surfaced along the way.
          </p>
          <p className="font-hand text-2xl mt-6 text-ink">Anphin Johns</p>
        </div>
      </div>
    </section>
  );
}