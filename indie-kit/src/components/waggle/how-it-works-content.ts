export type HowItWorksCodeLine = {
  line: string;
  tone?: "prompt" | "ok" | "muted";
};

export type HowItWorksStage = {
  number: string;
  label: string;
  title: string;
  body: string;
  takeaway: string;
  code: HowItWorksCodeLine[];
  meta: { label: string; value: string }[];
};

export const HOW_IT_WORKS_STAGES: readonly HowItWorksStage[] = [
  {
    number: "01",
    label: "Observe",
    title: "Waggle notices what is worth remembering.",
    body: "After a completed turn, Waggle stores the verbatim exchange first. It then extracts durable decisions, preferences, constraints, corrections, and outcomes into typed nodes, infers their relationships, and skips low-value chatter. Every memory stays scoped to the project, agent, and session.",
    takeaway:
      "The agent does the remembering in the background; the source conversation remains available as evidence.",
    code: [
      { line: "observe_conversation({", tone: "prompt" },
      { line: '  project: "waggle-mcp",', tone: "prompt" },
      {
        line: '  user_message: "Use PostgreSQL; MySQL replication hurt.",',
        tone: "prompt",
      },
      {
        line: '  assistant_response: "PostgreSQL decision recorded."',
        tone: "prompt",
      },
      { line: "})", tone: "prompt" },
      { line: "" },
      { line: "✓ verbatim_stored    true", tone: "ok" },
      { line: "✓ nodes_extracted    2  decision · fact", tone: "ok" },
      { line: "✓ edges_inferred     1  derived_from", tone: "ok" },
    ],
    meta: [
      {
        label: "Captures",
        value: "decisions · preferences · constraints · corrections · outcomes",
      },
      {
        label: "Scopes",
        value: "project · agent_id · session_id",
      },
    ],
  },
  {
    number: "02",
    label: "Persist",
    title: "A local graph keeps the decision—and what changed.",
    body: "Waggle keeps the resulting graph in ~/.waggle/waggle.db by default. A decision can link to the fact it came from; a later choice can update or contradict an earlier one. Temporal validity marks what is current without erasing why the old position existed.",
    takeaway:
      "The current answer stays clear, while previous decisions and their reasoning remain inspectable.",
    code: [
      { line: "~/.waggle/waggle.db", tone: "prompt" },
      { line: "" },
      { line: "decision   Use PostgreSQL", tone: "muted" },
      { line: "fact       MySQL replication was painful", tone: "muted" },
      {
        line: "edge       decision --derived_from--> fact",
        tone: "muted",
      },
      {
        line: "history    new decision --updates--> prior decision",
        tone: "muted",
      },
      { line: "status     current / superseded via valid_to", tone: "ok" },
    ],
    meta: [
      {
        label: "Nodes",
        value: "fact · entity · concept · preference · decision · question · note",
      },
      {
        label: "Relations",
        value:
          "updates · contradicts · depends_on · derived_from · relates_to",
      },
      {
        label: "Handoff",
        value: "shared local DB · portable .abhi file between machines",
      },
    ],
  },
  {
    number: "03",
    label: "Recall",
    title: "A fresh session gets only the context it needs.",
    body: "At session start, prime_context hydrates the agent with relevant scoped memory. Before a context-dependent answer, query_graph combines graph and verbatim retrieval, follows typed relationships, and separates current decisions from superseded ones. For broader tasks, build_context assembles a compact brief under a token budget.",
    takeaway:
      "No pasted recap and no full transcript replay—just the decision, its rationale, and the change history that matters now.",
    code: [
      {
        line: 'prime_context({ project: "waggle-mcp" })',
        tone: "prompt",
      },
      { line: "" },
      { line: "query_graph({", tone: "prompt" },
      {
        line: '  query: "What database did we choose, and why?",',
        tone: "prompt",
      },
      { line: '  retrieval_mode: "hybrid",', tone: "prompt" },
      { line: "  max_nodes: 8, max_depth: 1", tone: "prompt" },
      { line: "})", tone: "prompt" },
      { line: "" },
      { line: "✓ PostgreSQL   current decision", tone: "ok" },
      { line: "✓ MySQL pain   supporting fact", tone: "ok" },
      { line: "↳ MySQL        superseded alternative", tone: "muted" },
    ],
    meta: [
      {
        label: "Routine",
        value: "prime_context · query_graph",
      },
      {
        label: "Retrieval",
        value: "graph + verbatim + typed-edge expansion",
      },
      {
        label: "Advanced",
        value: "build_context · recursive · token-budgeted",
      },
    ],
  },
];
