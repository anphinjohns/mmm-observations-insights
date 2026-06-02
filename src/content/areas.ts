import type { Card } from "./types";

export const areas: Card[] = [
{
id: "editor-capacity",
title: "Editor Capacity Analysis",
tag: "Capacity",
summary:
"Understanding how workload is distributed, managed, and sustained across editors over time.",
body: [
"Workload distribution and project allocation patterns were reviewed across extended periods.",
"The analysis considered workload concentration, delivery commitments, and the impact of consecutive high-demand assignments.",
"The objective was to better understand how allocation decisions influence workload balance, consistency, and delivery timelines.",
],
notes: [
"Workload distribution",
"Project allocation",
"Delivery commitments",
"Workload concentration",
],
},
{
id: "hidden-labour",
title: "Hidden Labour",
tag: "Invisible Work",
summary:
"The work that exists beyond schedules, timelines, and project trackers.",
body: [
"A considerable portion of editing time is spent on tasks that are rarely reflected in project schedules or delivery estimates.",
"Activities such as syncing, footage organisation, troubleshooting, export corrections, and revision interpretation contribute significantly to overall workload.",
],
notes: [
"Audio-video syncing",
"Footage organisation",
"Render failures",
"Export corrections",
"Color consistency work",
"Revision interpretation",
],
},
{
id: "revision-analysis",
title: "Revision Analysis",
tag: "Revisions",
summary:
"Understanding where revisions originate and what drives correction cycles.",
body: [
"Revision patterns were reviewed to better understand the factors contributing to correction cycles.",
"Distinguishing between technical, creative, communication-related, and avoidable revisions provided greater clarity on where improvements may be possible.",
],
notes: [
"Technical revisions",
"Creative revisions",
"Communication-based revisions",
"Avoidable corrections",
"Rush-edit corrections",
],
},
{
id: "shoot-team-standardization",
title: "Shoot Team Standardization",
tag: "Shoot",
summary:
"How capture practices influence editing efficiency and downstream workload.",
body: [
"Capture practices, file management habits, and data handling workflows were reviewed to understand their impact on post-production.",
"The review focused on frame-rate consistency, audio management, file organisation, and workflow variations across teams and freelancers.",
],
notes: [
"Frame rate consistency",
"Audio recorder discipline",
"File naming systems",
"Data management practices",
"Freelancer consistency",
],
},
{
id: "editor-load-tracking",
title: "Editor Load Tracking",
tag: "Load",
summary:
"Understanding cumulative workload across multiple projects and delivery cycles.",
body: [
"Workload was examined beyond individual projects to better understand cumulative pressure across multiple assignments.",
"The review considered how project complexity, revision demands, and delivery schedules influence overall workload distribution.",
],
notes: [
"Back-to-back heavy projects",
"Correction fatigue",
"Workload concentration",
],
},
{
id: "quality-drop-patterns",
title: "Quality Consistency Patterns",
tag: "Quality",
summary:
"Understanding the factors that influence consistency across project deliveries.",
body: [
"Projects were reviewed to identify situations where maintaining consistency became more challenging.",
"Factors such as delivery timelines, workload concentration, revision cycles, and project complexity were examined to understand their influence on final output.",
],
notes: [
"Timeline pressure",
"Quality consistency",
"Delivery pressure",
"Revision cycles",
],
},
{
id: "client-experience",
title: "Client Experience & Communication",
tag: "Communication",
summary:
"How communication, expectations, and responsiveness shape the overall client experience.",
body: [
"Communication patterns, response timelines, and expectation management were reviewed as part of the broader client experience.",
"The review explored how communication quality, project updates, and overall client experience influence feedback, revision behaviour, and perception of the final delivery.",
],
notes: [
"Client communication",
"Response timelines",
"Expectation management",
"Project updates",
"Revision behaviour",
],
},
];
