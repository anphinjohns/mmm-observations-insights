import type { Card } from "./types";

export const observations: Card[] = [
{
id: "project-complexity",
title: "Project Complexity Is Uneven",
summary:
"Two projects with similar timelines can carry very different workloads.",
body: [
"Projects with similar delivery timelines often require very different levels of effort and attention.",
"Factors such as event scale, footage volume, client expectations, and revision requirements can significantly influence workload.",
],
related: ["creative-fatigue", "trust-based-allocation"],
},
{
id: "hidden-labour-impact",
title: "Hidden Labour Shapes Timelines",
summary:
"A significant portion of editing work exists outside schedules, trackers, and delivery estimates.",
body: [
"A considerable amount of editing time is spent on work that is rarely visible in schedules or project trackers.",
"Tasks such as file copying, syncing, footage organisation, troubleshooting, export corrections, and revision interpretation often influence delivery timelines more than expected.",
],
related: ["shoot-day-impact", "scheduling-pressure"],
},
{
id: "communication-revisions",
title: "Communication Influences Revision Behaviour",
summary:
"The quality of communication often affects both the volume and nature of revisions.",
body: [
"Projects with clearer communication and expectation alignment generally experience smoother revision cycles.",
"When expectations are unclear or feedback lacks context, revision rounds often become longer and more complex.",
],
related: ["client-perception"],
},
{
id: "client-perception",
title: "Client Experience Shapes Edit Perception",
summary:
"Final deliveries are often judged within the context of the overall client experience.",
body: [
"The final edit is often evaluated within the context of the client's broader experience throughout the project.",
"Communication quality, response timelines, and project updates can influence how feedback is delivered and how the final work is perceived.",
],
related: ["communication-revisions"],
},
{
id: "creative-fatigue",
title: "Creative Fatigue Develops Gradually",
summary:
"Creative fatigue often builds over time before becoming visible in output or performance.",
body: [
"Creative fatigue tends to develop gradually rather than appearing suddenly, particularly during periods of sustained workload.",
"Editors handling multiple demanding projects in succession may experience reduced creative flexibility before visible signs appear in output quality or performance.",
],
related: [
"project-complexity",
"trust-based-allocation",
"scheduling-pressure",
],
},
{
id: "shoot-day-impact",
title: "Shoot-Day Decisions Travel Downstream",
summary:
"Choices made during capture often influence efficiency, workload, and corrections later in the workflow.",
body: [
"Decisions made during capture frequently affect editing efficiency throughout post-production.",
"Consistency in frame rates, audio handling, file organisation, and data management can significantly reduce downstream effort.",
],
related: ["hidden-labour-impact"],
},
{
id: "scheduling-pressure",
title: "Scheduling Pressure Builds Quietly",
summary:
"Most scheduling pressure develops through accumulated commitments rather than major disruptions.",
body: [
"Scheduling pressure often develops through small overlaps, adjustments, and additional requests rather than a single major event.",
"Minor scheduling changes can accumulate over time and create significant pressure across multiple projects.",
],
related: ["hidden-labour-impact", "creative-fatigue"],
},
{
id: "trust-based-allocation",
title: "Reliability Often Attracts More Work",
summary:
"Workload distribution is often influenced by trust and consistency as much as by availability.",
body: [
"Editors who consistently deliver strong results often become the preferred choice for demanding projects.",
"Over time, this can contribute to uneven workload patterns when project complexity is not considered alongside availability.",
],
related: ["project-complexity", "creative-fatigue"],
},
];
