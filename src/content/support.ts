/**
 * Content for the Technical Support page. This describes method and
 * reasoning, demonstrated with a real incident from the Nuvita codebase. It
 * makes no claims about employment.
 */

export type MethodStep = {
  id: string;
  verb: string;
  title: string;
  goal: string;
  actions: string[];
  output: string;
};

export const method: MethodStep[] = [
  {
    id: "triage",
    verb: "Triage",
    title: "Understand impact before touching anything",
    goal: "Decide how urgent this is and who is affected.",
    actions: [
      "Capture the report in the user's own words, with the exact error text or a screenshot.",
      "Establish scope: one user, one team or everyone? Since when?",
      "Set priority from impact × urgency, and acknowledge with a realistic first update time.",
    ],
    output: "A ticket with priority, scope and an owner.",
  },
  {
    id: "reproduce",
    verb: "Reproduce",
    title: "Make the problem happen on demand",
    goal: "Turn a report into reliable steps.",
    actions: [
      "Match the environment: OS, browser, app version, account, network.",
      "Write the shortest steps that trigger the fault.",
      "If it won't reproduce, collect logs, timestamps and request IDs from the next occurrence.",
    ],
    output: "Repro steps anyone on the team can follow.",
  },
  {
    id: "isolate",
    verb: "Isolate",
    title: "Halve the search space",
    goal: "Find which layer the fault lives in.",
    actions: [
      "Work the layers in order: device → OS → network → DNS → service → application → data.",
      "Change one variable at a time: another user, another device, another network.",
      "Check what changed recently: deployments, updates, configuration, credentials.",
    ],
    output: "The failing layer, with evidence.",
  },
  {
    id: "diagnose",
    verb: "Diagnose",
    title: "Find the root cause, not just the symptom",
    goal: "Explain why it happens, not only what happens.",
    actions: [
      "Ask 'why?' until the answer is a cause you can fix or prevent.",
      "Confirm the hypothesis: predict a result, then test it.",
      "Separate the trigger from the underlying weakness.",
    ],
    output: "A root cause written in one sentence.",
  },
  {
    id: "resolve",
    verb: "Resolve",
    title: "Fix it safely, with a way back",
    goal: "Restore service without creating a new incident.",
    actions: [
      "Offer a workaround first if the proper fix will take time.",
      "Apply the smallest change that addresses the cause, with a rollback plan.",
      "Escalate with full context the moment it needs access or expertise I don't have.",
    ],
    output: "Service restored, and the change recorded.",
  },
  {
    id: "verify",
    verb: "Verify",
    title: "Prove it's fixed for the person who reported it",
    goal: "Confirm the outcome, not the activity.",
    actions: [
      "Re-run the original repro steps: they should now pass.",
      "Confirm with the user in their environment.",
      "Watch for recurrence. Add a test or monitor where it makes sense.",
    ],
    output: "Confirmation from the user.",
  },
  {
    id: "document",
    verb: "Document",
    title: "Leave the next person a shortcut",
    goal: "Make the next occurrence a five-minute fix.",
    actions: [
      "Close the ticket with symptom, cause, fix and prevention.",
      "Update or create the knowledge-base article.",
      "Flag recurring issues to whoever owns the product or system.",
    ],
    output: "A searchable record and a better runbook.",
  },
  {
    id: "communicate",
    verb: "Communicate",
    title: "Keep people informed the whole way through",
    goal: "No one should have to chase for an update.",
    actions: [
      "Plain language, no jargon: what happened, what we did, what they need to do.",
      "Send updates on the schedule promised, even when there's no news yet.",
      "Close the loop and invite follow-up.",
    ],
    output: "A user who trusts the next ticket will be handled well.",
  },
];

export type IncidentReport = {
  id: string;
  title: string;
  /** Shown as the badge; defaults to "Resolved · prevented". Only claim what actually happened. */
  status?: string;
  source: { label: string; href: string };
  fields: { label: string; value: string }[];
  timeline: { step: string; note: string }[];
};

export const incident: IncidentReport = {
  id: "NUV-INC-01",
  title: "Duplicate cart lines for products without variants",
  source: { label: "Nuvita incident reports", href: "/works/nuvita" },
  fields: [
    { label: "Symptom", value: "The same product could appear twice as separate lines in one cart." },
    {
      label: "Impact",
      value: "Confusing carts and incorrect quantities at checkout. Affected only products without variants.",
    },
    {
      label: "Root cause",
      value:
        "In PostgreSQL, NULL ≠ NULL. The unique index on (cart, product, variant) treated two NULL variant ids as distinct, so both rows were accepted.",
    },
    {
      label: "Fix",
      value:
        "A hand-written unique expression index using COALESCE(variantId, ''), plus a find-then-write path that returns a readable 409.",
    },
    {
      label: "Prevention",
      value:
        "End-to-end tests run against `migrate deploy`, not `db push`, so tests use the exact production schema, hand-written indexes included.",
    },
  ],
  timeline: [
    { step: "Observe", note: "Two rows for one product in the same cart." },
    { step: "Isolate", note: "Only products where variantId is NULL." },
    { step: "Diagnose", note: "NULL values are distinct under a standard unique index." },
    { step: "Resolve", note: "COALESCE expression index in the migration." },
    { step: "Prevent", note: "Tests apply migrations exactly as production does." },
  ],
};

/**
 * Found by testing RSLR (Rivers State Law Reports, where I work in technical support) as a customer would.
 * The fix was checked against the sample volume but not yet applied to the client's code,
 * so the status says so.
 */
export const rslrIncident: Omit<IncidentReport, "source"> = {
  id: "RSLR-01",
  title: "Case page shows only the end of the parties' names",
  status: "Root cause found · fix verified",
  fields: [
    {
      label: "Symptom",
      value: "Opening Briggs v. Obuah, a reader sees the full title as “OF THE OBUAH FAMILY)” instead of the parties.",
    },
    {
      label: "Impact",
      value:
        "Readers can't see who the parties are, so the case is harder to identify and cite. Any long title with a representative party, “(for himself and on behalf of …)”, is at risk, and those are common in land and chieftaincy cases.",
    },
    {
      label: "Root cause",
      value:
        "The PDF importer builds a title by walking up from the court line while each line is indented or mostly capitals. One line of this title starts at the left margin, and its “(for themselves and on behalf” phrase is lower case, so the walk stopped there and kept only the last line.",
    },
    {
      label: "Fix",
      value:
        "Ignore bracketed representative phrases when checking whether a title line is in capitals. Checked against the sample volume: Briggs v. Obuah gets its full title and the other four cases are unchanged.",
    },
    {
      label: "Prevention",
      value:
        "A parser test for representative-party titles, then a re-import of the volume and an editor review before the case is republished.",
    },
  ],
  timeline: [
    { step: "Observe", note: "A case page showing a fragment instead of the parties." },
    { step: "Isolate", note: "Stored that way in the database: an import fault, not a display one." },
    { step: "Diagnose", note: "One title line at the margin and under 70% capitals stopped the walk." },
    { step: "Resolve", note: "Ignore bracketed phrases in the capitals check; verified on all five cases." },
    { step: "Prevent", note: "A parser test for representative-party titles." },
  ],
};

export type Playbook = {
  symptom: string;
  ladder: { check: string; tool: string }[];
};

export const playbooks: Playbook[] = [
  {
    symptom: "“The website won't load for me.”",
    ladder: [
      { check: "Does any other site load? Same device on a different network?", tool: "browser · phone hotspot" },
      { check: "Has the device got an IP address and a gateway?", tool: "ipconfig · ip addr" },
      { check: "Is the gateway reachable?", tool: "ping" },
      { check: "Does the name resolve, and to the right address?", tool: "nslookup · dig" },
      { check: "Is the port reachable and the certificate valid?", tool: "curl -v · openssl s_client" },
      { check: "Is it the account or the app? Try a private window or another user.", tool: "browser profile" },
    ],
  },
  {
    symptom: "“I can't sign in.”",
    ladder: [
      { check: "Exact error message and time, so it can be matched in logs.", tool: "ticket" },
      { check: "Is the account active, unlocked and not expired?", tool: "admin console" },
      { check: "Is the system clock correct? (Breaks MFA codes and tokens.)", tool: "OS settings" },
      { check: "Is it cached credentials or a session cookie? Clear and retry.", tool: "credential manager · browser" },
      { check: "Does the user have the right role or group for this resource?", tool: "access review" },
    ],
  },
  {
    symptom: "“The app is slow / keeps crashing.”",
    ladder: [
      { check: "Everyone or one machine? Since an update?", tool: "scope questions" },
      { check: "CPU, memory and disk pressure on the device.", tool: "Task Manager · top · df" },
      { check: "Error events around the crash time.", tool: "Event Viewer · journalctl" },
      { check: "Clean profile or reinstall versus a data/config issue.", tool: "safe mode · new profile" },
      { check: "Reproducible server-side? Then escalate with request IDs.", tool: "logs · escalation" },
    ],
  },
];

/**
 * One real bug (NUV-INC-01), written for two readers: the customer who reported it and
 * the developers who change the code. Facts match the incident report above.
 */
export const communication = {
  basedOn: "Based on the real NUV-INC-01 incident: duplicate cart lines for products without variants.",
  customer: {
    subject: "Re: My cart shows the same item twice",
    paragraphs: [
      "Hi Ada, thanks for the screenshots. They helped a lot.",
      "Your cart showed the same item twice because of a fault in how we stored items without a size option. It wasn't anything you did.",
      "The fault is fixed and your cart has been corrected. Nothing was charged twice, and you don't need to do anything.",
      "If you see it again, reply here and it comes straight back to me.",
    ],
  },
  team: [
    {
      label: "Repro",
      value: "Add a product without a size option to the cart twice: two rows. Only rows where variantId is NULL.",
    },
    {
      label: "Cause",
      value:
        "The unique index on (cart, product, variant) lets both rows through, because in PostgreSQL NULL is not equal to NULL.",
    },
    {
      label: "Fix",
      value:
        "A unique expression index on COALESCE(variantId, ''), and a find-then-write path that returns a readable 409.",
    },
    {
      label: "Prevention",
      value:
        "End-to-end tests run against migrate deploy, not db push, so they use the production schema, hand-written indexes included.",
    },
  ],
};

/**
 * Status-page updates written for NUV-INC-02, a real outage (the storefront showed no products
 * after a release). The incident report has no clock times, so updates are shown by stage.
 */
export const statusUpdates = {
  basedOn: "Written for NUV-INC-02, a real outage: the store showed no products after a release.",
  updates: [
    {
      stage: "Investigating",
      text: "The store is showing no products, so you can't browse or buy right now. We're looking into it. Next update within 30 minutes.",
    },
    {
      stage: "Identified",
      text: "A release went out before the database changes it depends on. Product and category pages are affected; the rest of the site is up. Next update within 30 minutes.",
    },
    {
      stage: "Resolved",
      text: "The database changes are in place and the store is working normally. If a page still looks empty, refresh it once. A short write-up on the cause and what we're changing will follow.",
    },
  ],
};

export type SupportCase = {
  issue: string;
  /** Only for rows that aren't in the case study's issue log. */
  title?: string;
  customer: string;
  response: string;
  escalate: string;
};

/**
 * How each issue from the Hercules technical support case study would arrive as a
 * ticket and be handled. Source: the hercules-support case study.
 */
export const supportCase = {
  href: "/works/hercules-support",
  report: "/work/hercules-support/report.pdf",
  cases: [
    {
      issue: "HRC-001",
      customer: "“The preview just keeps loading. Did my build fail?”",
      response: "Refresh the preview, then restart it. Don't spend credits re-prompting.",
      escalate: "Engineering, if it repeats after the self-help steps",
    },
    {
      issue: "HRC-002",
      customer: "“The landing page looks empty.”",
      response: "Send one message listing every section you want.",
      escalate: "Product, as feedback",
    },
    {
      issue: "HRC-003",
      customer: "“My two apps look the same, and the colours clash.”",
      response: "One restyle message that names real colours.",
      escalate: "Product, as feedback",
    },
    {
      issue: "HRC-004",
      customer: "“Part of the page is blank while it's building. Should I tell the agent to fix it?”",
      response: "Wait for the agent to finish, then check for sections that only appear on scroll.",
      escalate: "Engineering, if a page is still blank after the build",
    },
    {
      issue: "HRC-005",
      customer:
        "Usually found in testing. A genuine user may ask why their apps “disappeared” after signing in with a variant of their email.",
      response: "Find the other account by the main address, and help them sign in to the right one.",
      escalate: "Engineering, and trust and safety",
    },
    {
      issue: "HRC-006",
      customer: "Not reported by customers. Found in testing.",
      response: "No customer reply.",
      escalate: "Trust and safety, with an escalation note",
    },
    {
      issue: "Billing",
      title: "Paying from Europe: local payment methods and VAT invoices",
      customer: "“Can I pay by iDEAL or SEPA? I need our VAT number on the invoice.”",
      response: "Cards, Apple Pay or Google Pay; add the VAT ID in Billing Details.",
      escalate: "Sales, for Enterprise payment options",
    },
  ] satisfies SupportCase[],
};
