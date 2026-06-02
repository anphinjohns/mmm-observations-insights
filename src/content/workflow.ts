import type { Card } from "./types";

export const workflow: Card[] = [
{
id: "project-allocation",
title: "Project Allocation",
tag: "Allocation",
summary:
"Projects are assigned based on requirements, editor familiarity, and current workload.",
body: [
"Projects are assigned based on project requirements, editor familiarity, and existing workload.",
"Allocation decisions balance project continuity, team capacity, and delivery timelines.",
],
},
{
id: "editor-coordination",
title: "Editor-POC Coordination",
tag: "Communication",
summary:
"POCs and editors remain connected throughout the editing and delivery process.",
body: [
"POCs collect client preferences, references, and expectations before the editing process begins, allowing editors to start with greater clarity.",
"Feedback received during delivery is reviewed and communicated back to the editing team to align the final output with client expectations.",
],
},
{
id: "project-tracking",
title: "Project Tracking",
tag: "Tracking",
summary:
"Projects move through defined stages that provide visibility into progress and status.",
body: [
"Projects move through clearly defined stages that provide visibility into current progress and status.",
"Tracking provides visibility into priorities, pending work, and upcoming delivery requirements.",
],
},
{
id: "revision-management",
title: "Revision Management",
tag: "Revisions",
summary:
"Client feedback is reviewed, communicated, and incorporated throughout the delivery process.",
body: [
"Client feedback is reviewed, consolidated, and translated into actionable changes for the editing team.",
"The process focuses on maintaining clarity around client expectations and ensuring feedback is communicated effectively.",
],
},
{
id: "department-coordination",
title: "Department Coordination",
tag: "Coordination",
summary:
"Different teams remain connected throughout the lifecycle of a project.",
body: [
"Multiple teams contribute to a project across different stages of its lifecycle.",
"Regular coordination ensures information, assets, and responsibilities move smoothly between teams.",
],
},
{
id: "shoot-to-edit-flow",
title: "Shoot-to-Edit Flow",
tag: "Workflow",
summary:
"Work moves through multiple stages and teams before reaching final delivery.",
body: [
"Projects pass through several stages before reaching final delivery, beginning at the shoot and continuing through post-production.",
"Decisions made during capture, data management, and project preparation influence editing efficiency later in the workflow.",
],
},
];
