import { SectionHeader } from "../SectionHeader";
import { CardModalGrid } from "../CardModalGrid";
import { workflow } from "@/content/workflow";

export function CurrentWorkflow() {
  return (
    <section id="workflow" className="relative py-32 px-6 bg-paper-deep/40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="03"
          tag="Current Workflow"
          title="Understanding the current workflow."
          intro="The workflow is more than a sequence of tasks—it is a network of decisions, communication, and coordination."
        />
        <CardModalGrid cards={workflow} columns={3} tapeColor="beige" />
      </div>
    </section>
  );
}