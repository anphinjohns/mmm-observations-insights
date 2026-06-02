import { SectionHeader } from "../SectionHeader";
import { CardModalGrid } from "../CardModalGrid";
import { LoadIndexExplorer } from "../LoadIndexExplorer";
import { areas } from "@/content/areas";

export function AreasStudied() {
  return (
    <section id="areas" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="04"
          tag="Areas Studied"
          title="The parts of the workflow that asked for a closer look."
          intro="Each area is studied as a system, not as a verdict. The aim is to make the existing texture legible."
        />
        <LoadIndexExplorer />
        <div className="mt-20">
          <div className="flex items-baseline justify-between mb-10 flex-wrap gap-3">
            <h3 className="font-hand text-3xl text-tape-red">— further areas</h3>
            <span className="text-xs uppercase tracking-[0.25em] text-ink-soft">click any card</span>
          </div>
          <CardModalGrid cards={areas} columns={3} />
        </div>
      </div>
    </section>
  );
}