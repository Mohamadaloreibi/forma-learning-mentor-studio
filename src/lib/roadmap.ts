export type PlannedModule = {
  name: string;
  summary: string;
  useCases: readonly string[];
};
/** Planned capabilities shown in the workspace. None are implemented in the prototype. */
export const plannedModules: readonly PlannedModule[] = [
  { name: "Lerafy Discover", summary: "Identify opportunities for AI adoption and workplace automation.", useCases: ["Map recurring tasks across a team", "Spot where an assistant could help first", "Prioritise ideas by effort and value"] },
  { name: "AI Skills Passport", summary: "A personal AI competency profile with learning progress and practical skills.", useCases: ["See completed lessons and practice in one place", "Show practical skills to your manager", "Find the next skill worth learning"] },
  { name: "AI Playground", summary: "A controlled environment for experimenting with and evaluating AI agents.", useCases: ["Compare agent versions side by side", "Test against sample inputs safely", "Review results before requesting approval"] },
  { name: "Workflow Studio", summary: "Build and manage connected workplace workflows.", useCases: ["Chain approved assistants into a process", "Add human review checkpoints", "Keep a visible record of each run"] },
  { name: "Lerafy Company Brain", summary: "Connect organizational knowledge, documents and internal information.", useCases: ["Ground answers in approved team documents", "Help new colleagues find the right policy", "Keep knowledge current in one place"] },
  { name: "Lerafy Guard", summary: "Centralized governance, permissions, human approvals and audit records.", useCases: ["Set who can build and publish agents", "Require approval before real actions", "Review an audit trail of agent activity"] },
  { name: "Lerafy Intelligence", summary: "Understand AI adoption, organizational capabilities and measurable business impact.", useCases: ["Follow adoption across teams", "Understand skill growth over time", "Connect AI use to outcomes you define"] },
  { name: "Lerafy Exchange", summary: "Discover and share reusable AI agents and workflow templates.", useCases: ["Reuse an assistant another team built", "Share a reviewed workflow template", "Start from proven patterns"] },
];
