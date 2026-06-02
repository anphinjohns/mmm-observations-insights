import { SectionHeader } from "../SectionHeader";
import { CardModalGrid } from "../CardModalGrid";
import { research } from "@/content/research";

export function ResearchApproach() {
  return (
    <section id="research" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="02"
          tag="Research Approach"
          title="How the workflow was studied."
          intro="A combination of quiet observation, open conversations, and pattern reading — collected over time rather than in a single audit."
        />
        <CardModalGrid cards={research} columns={4} />
      </div>
    </section>
  );
}