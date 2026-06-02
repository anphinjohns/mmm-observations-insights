import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/sections/Hero";
import { ResearchApproach } from "@/components/site/sections/ResearchApproach";
import { CurrentWorkflow } from "@/components/site/sections/CurrentWorkflow";
import { AreasStudied } from "@/components/site/sections/AreasStudied";
import { KeyObservations } from "@/components/site/sections/KeyObservations";
import { ActionsInitiated } from "@/components/site/sections/ActionsInitiated";
import { Opportunities } from "@/components/site/sections/Opportunities";
import { Marquee } from "@/components/site/Marquee";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Workflow Observations & Operational Insights — Anphin" },
      {
        name: "description",
        content:
          "An editorial archive of workflow observations and operational insights across wedding media production, by Anphin.",
      },
      { property: "og:title", content: "Workflow Observations & Operational Insights — Anphin" },
      {
        property: "og:description",
        content:
          "An editorial archive of workflow observations and operational insights across wedding media production.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative overflow-x-clip">
      <Hero />
      <Marquee
        items={[
          "workflow archive",
          "observations",
          "production rhythm",
          "Magic Motion Media",
          "editorial",
        ]}
        tint="ink"
      />
      <ResearchApproach />
      <CurrentWorkflow />
      <Marquee
        items={["load index", "complexity profile", "session hours", "camera count", "event days"]}
        tint="red"
        reverse
      />
      <AreasStudied />
      <KeyObservations />
      <ActionsInitiated />
      <Marquee
        items={["worth exploring", "open questions", "observations", "possibilities", " Magic Motion Media"]}
        tint="ochre"
      />
      <Opportunities />
    </main>
  );
}
