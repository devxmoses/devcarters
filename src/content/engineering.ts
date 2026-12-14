/**
 * How I engineer software: one method, used on the home page (short form) and the
 * Software Engineering page (full form). General practice, not one project's decisions.
 */

export type EngineeringStep = {
  id: string;
  verb: string;
  /** One line for the home page grid. */
  goal: string;
  /** Fuller explanation for the Software Engineering page. */
  body: string;
  group: "systems" | "ai";
};

export const engineeringSteps: EngineeringStep[] = [
  {
    id: "understand",
    verb: "Understand",
    goal: "Who it's for and what must never go wrong.",
    body: "Users, data and failure cases come first. The stack is chosen to fit those answers, not the other way round.",
    group: "systems",
  },
  {
    id: "model",
    verb: "Model the rules",
    goal: "Put rules where they can't be skipped.",
    body: "Anything that must always be true lives in the schema, the types or the database, not in a comment or a code review.",
    group: "systems",
  },
  {
    id: "failure",
    verb: "Design for failure",
    goal: "Assume the network drops and requests repeat.",
    body: "Transactions, idempotency and retries keep data correct when things go wrong, and side effects never break the core path.",
    group: "systems",
  },
  {
    id: "test",
    verb: "Test",
    goal: "Check what production runs, on every change.",
    body: "Tests exercise real behaviour against the real configuration and run in CI on every change, so a green build means something.",
    group: "systems",
  },
  {
    id: "observe",
    verb: "Observe",
    goal: "See what really happens after release.",
    body: "Logs, error tracking and traces show how the system behaves in use, so problems are found before users report them.",
    group: "systems",
  },
  {
    id: "document",
    verb: "Write down why",
    goal: "Record decisions, not only changes.",
    body: "Every non-obvious choice gets a short note: what was decided, why, and what it costs. Small, reviewable changes keep the history readable.",
    group: "systems",
  },
  {
    id: "constrain",
    verb: "Constrain the model",
    goal: "Treat LLM output like any untrusted input.",
    body: "Model output is validated against a schema, grounded in cited sources, and rejected or re-asked when it doesn't hold up.",
    group: "ai",
  },
  {
    id: "measure",
    verb: "Measure",
    goal: "Compare on accuracy, speed and cost.",
    body: "Models, prompts and routes are compared on a test set, and uncertain results go to a person instead of being guessed.",
    group: "ai",
  },
];

/** The "write down why" practice, with a real decision note from OmniLedger. */
export const writeDownWhy = {
  headline: "I write down why, not only what.",
  body: "Code shows what a system does. A short decision note shows why it does it that way, so the next person, or the next ticket, doesn't start from zero and doesn't undo a choice that mattered.",
  example: {
    source: "OmniLedger · decision note",
    href: "/works/omniledger",
    fields: [
      { label: "Decision", value: "Integers, never floats." },
      {
        label: "What",
        value: "Amounts are stored in the currency's smallest unit (₦12.50 is 1250 kobo) and handled as bigint.",
      },
      { label: "Why", value: "So there are no rounding errors to reconcile later." },
    ],
  },
};
