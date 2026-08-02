import DiffDemo from "@/components/diff-demo";
import WaitlistForm from "@/components/waitlist-form";
import { STRIPE_PAYMENT_LINK } from "@/lib/constants";

// Output of `figlet aeto` (standard font). Kept as a string so JSX can't reflow it.
const LOGO =
  "             _        \n" +
  "   __ _  ___| |_ ___  \n" +
  "  / _` |/ _ \\ __/ _ \\ \n" +
  " | (_| |  __/ || (_) |\n" +
  "  \\__,_|\\___|\\__\\___/ ";

const STEPS = [
  {
    n: "01",
    title: "Paste the brief",
    body: "A client email, a job post, a rough description — or a GitHub repo link, if the job is extending an existing codebase. Aeto asks one or two clarifying questions if the brief is thin.",
  },
  {
    n: "02",
    title: "Check the draft",
    body: "Every estimate, phase, and clause is editable. Aeto learns your rates, your stack, and your standard terms — the second proposal sounds like you wrote it.",
  },
  {
    n: "03",
    title: "Send and track",
    body: "A clean web page or branded PDF under your name. See when the client opens it. Click-to-accept closes the deal.",
  },
];

const SPEC = [
  {
    n: "1.0",
    title: "Executive summary",
    body: "The project in the client's language, not yours. The paragraph that makes a non-technical buyer feel understood before they read a single number.",
  },
  {
    n: "2.0",
    title: "Phased scope",
    body: "Milestones a client can actually follow. Breaking the work into phases turns one intimidating quote into a sequence of yeses — and gives you clean points to get paid.",
  },
  {
    n: "3.0",
    title: "Recommended stack",
    body: 'The tools, with the "why" in plain English. "Next.js so it loads fast on mobile" reads as expertise; a bare tech list reads as jargon. It\'s how you justify the price without sounding defensive.',
  },
  {
    n: "4.0",
    title: "Estimates per phase",
    body: "Time and cost split across the work, never one scary lump sum. Itemised numbers are harder to haggle down and easier to say yes to.",
  },
  {
    n: "5.0",
    title: "Payment schedule",
    body: "Tied to milestones, so you're never carrying weeks of unpaid work. A deposit and staged payments are the difference between getting paid and chasing an invoice.",
  },
  {
    n: "6.0",
    title: "Terms",
    body: 'Revision limits, change-request handling, IP transfer on final payment. The paragraphs that stop "one small change" from eating week nine — the single biggest source of unpaid scope creep.',
  },
];

const LEDGER = [
  ["Billable rate (example)", "$75/hr"],
  ["Time per proposal, done properly", "3–4 hrs"],
  ["Cost of one proposal in lost billable time", "$225–300"],
  ["Proposals you write per month", "3–6"],
  ["Unbillable hours per month", "9–24"],
];

const FAQ = [
  [
    "Do I still control the numbers?",
    "Completely. Aeto drafts; you approve every estimate, rate, and clause before anything is sent. Nothing goes out without your sign-off.",
  ],
  [
    "Is this legal advice?",
    "No. The terms sections are well-structured starting points used by working freelancers, not legal advice. For high-stakes contracts, have a lawyer review.",
  ],
  [
    "What about GitHub or Upwork?",
    "You can paste a GitHub repo link at launch — Aeto reads the README, file tree, and dependencies to scope work on an existing codebase. Deeper repo analysis and importing from job posts are on the founding-member roadmap.",
  ],
  [
    "Is the free tier actually free?",
    'Yes. Two full proposals a month, real dev-grade scope and estimates, no card required. Free proposals carry a small "Made with Aeto" footer and export to Markdown. You upgrade when you want your own branding and a trackable send page.',
  ],
  [
    "What does it cost after beta?",
    "Founding members keep $29/mo forever. Public pricing is planned at $49/mo, with a $99/mo tier for small agencies. The free tier stays free.",
  ],
  [
    "Do you have a team plan?",
    "An agency tier with shared templates, multiple seats, and team-wide rate settings is coming after beta. Founding members get first access and input on it.",
  ],
  [
    "When can I use it?",
    "Founding members get beta access first, within the next few weeks.",
  ],
];

const FREE_LINES = [
  "+ 2 proposals per month",
  "+ Full dev-grade scope, stack & estimates",
  "+ Edit everything, export to Markdown",
  '· Sent with a small "Made with Aeto" footer',
  "· No card required",
];

const FOUNDING_LINES = [
  "+ Unlimited proposals",
  "+ Your branding — no Aeto footer",
  "+ Trackable send page — see when the client opens it",
  "+ Branded PDF export & click-to-accept",
  "+ Saved rates, stack & terms — every draft sounds like you",
  "+ Direct line to the founder; vote on the roadmap",
  "+ Price never increases",
];

function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="wrap py-14 md:py-20">
      <h2 className="h2 hash">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <header className="wrap flex items-start justify-between pt-8 pb-4">
        <div>
          <a href="#top" className="sr-only">
            Aeto — home
          </a>
          <pre
            aria-hidden="true"
            /* leading must stay loose enough that the underscores don't touch the row below */
            className="hidden xs:block text-[10px] leading-[1.3] sm:text-[11px]"
          >
            {LOGO}
          </pre>
          <span aria-hidden="true" className="xs:hidden text-lg font-bold tracking-tight">
            aeto
          </span>
          <p className="mt-1 text-[0.7rem] text-[color:var(--color-rule)]">v0.1.0-beta</p>
        </div>
        <a href="#waitlist" className="bracket mt-1">
          [ join the waitlist ]
        </a>
      </header>

      <main id="top">
        {/* ---------- hero ---------- */}
        <div className="wrap pt-10 pb-14 md:pt-14 md:pb-20">
          <DiffDemo>
            <h1 className="h1 mt-7">Win the project before you write a line of code.</h1>
            <p className="prose mt-6">
              Paste the client&rsquo;s brief — or a GitHub repo link. Aeto drafts a
              developer-grade proposal — phased scope, tech stack, estimates, payment
              schedule, revision limits, IP terms. You check every number, then send it as
              a trackable page or PDF. Minutes, not evenings.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a href="#pricing" className="btn btn-primary">
                Start free
              </a>
              <a href="#spec" className="bracket underline">
                {/* ASCII arrow: → isn't in the latin subset and would fall back. */}
                See what&rsquo;s included -&gt;
              </a>
            </div>
          </DiffDemo>
        </div>

        {/* ---------- 2. the problem ---------- */}
        <Section title="The client can't read your code. They can read your proposal.">
          <p className="prose">
            Every project starts the same way: someone asks &ldquo;can you send me a
            proposal?&rdquo; and <mark>three unbillable hours</mark> disappear into a
            Google Doc. It comes out vague, so you either lose to an agency with a polished
            document — or win, and discover the vagueness later, when &ldquo;one small
            change&rdquo; turns into week nine of an eight-week project. The proposal is
            where projects are won and where scope creep is born. It deserves better than
            being the thing you rush at 11pm.
          </p>
        </Section>

        {/* ---------- 3. how it works ---------- */}
        <Section title="How it works">
          <div className="border-t-2 border-[color:var(--color-ink)]">
            {STEPS.map((s) => (
              <div
                key={s.n}
                className="grid gap-x-6 gap-y-2 border-b-2 border-[color:var(--color-ink)] py-6 md:grid-cols-[4rem_15rem_1fr]"
              >
                <span className="text-[0.85rem] text-[color:var(--color-rule)]">{s.n}</span>
                <span className="font-bold">{s.title}</span>
                <p className="prose">{s.body}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ---------- 4. the spec ---------- */}
        <Section id="spec" title="The spec, standard.">
          <p className="prose">
            Every Aeto proposal ships with six sections most freelance proposals leave out.
            Here&rsquo;s what each one does for you.
          </p>
          <div className="mt-10 grid md:grid-cols-2 md:gap-x-14">
            {SPEC.map((s) => (
              <div key={s.n} className="border-t-2 border-[color:var(--color-ink)] py-6">
                <p className="font-bold">
                  <span className="text-[color:var(--color-rule)]">{s.n}</span> {s.title}
                </p>
                <p className="prose mt-2">{s.body}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ---------- 5. the objection ---------- */}
        <Section title={`"Couldn't I just use ChatGPT?"`}>
          <p className="prose">
            You could — and you&rsquo;d get a generic document that reads like everyone
            else&rsquo;s, with estimates it made up and terms it forgot. Aeto is opinionated
            about one thing only: <mark>developer proposals</mark>. It structures scope the
            way software actually gets built, keeps your rates and terms on file, formats a
            client-ready document, and tells you when it&rsquo;s been opened. The
            highlighter, not the pen, is what you&rsquo;re paying for.
          </p>
        </Section>

        {/* ---------- 5.5 the value breakdown ---------- */}
        <Section title="What an evening of your time is worth.">
          <div className="max-w-2xl border-2 border-[color:var(--color-ink)] rounded-[2px] px-5 py-5 sm:px-7">
            {LEDGER.map(([label, value]) => (
              <div key={label} className="ledger-row">
                <span>{label}</span>
                <span className="leader" aria-hidden="true" />
                <span>{value}</span>
              </div>
            ))}
            <div className="my-3 border-t-2 border-[color:var(--color-ink)]" />
            <div className="ledger-row font-bold">
              <span>Aeto</span>
              <span className="leader" aria-hidden="true" />
              <span>$29/mo</span>
            </div>
            <div className="ledger-row">
              <span>It pays for itself the first time you</span>
              <span className="leader" aria-hidden="true" />
              <span>open it</span>
            </div>
          </div>
          <p className="prose mt-6">
            The maths isn&rsquo;t close. Aeto costs <mark>less than twenty minutes</mark> of
            your time and gives back most of an evening, every month.
          </p>
        </Section>

        {/* ---------- 6. pricing ---------- */}
        <Section id="pricing" title="Two ways in.">
          <div className="grid gap-10 md:grid-cols-2 md:gap-8">
            <div className="flex flex-col border-2 border-[color:var(--color-ink)] rounded-[2px] p-7">
              <p className="text-2xl font-bold">Free</p>
              <p className="mt-2 text-3xl font-bold">$0</p>
              <div className="mt-7 flex-1 space-y-2 text-[0.85rem]">
                {FREE_LINES.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
              <a href="#waitlist" className="btn btn-secondary mt-8">
                Start free
              </a>
            </div>

            <div className="relative flex flex-col border-2 border-[color:var(--color-ink)] rounded-[2px] p-7 shadow-flat">
              <span className="absolute -top-px right-6 border-2 border-t-0 border-[color:var(--color-ink)] px-2 py-1 text-[0.65rem] tracking-[0.14em]">
                FOUNDING
              </span>
              <p className="text-2xl font-bold">Founding member</p>
              <p className="mt-2 text-3xl font-bold">$29/mo</p>
              <p className="text-[0.78rem] text-[color:var(--color-rule)]">locked for life</p>
              <div className="mt-7 flex-1 space-y-2 text-[0.85rem]">
                {FOUNDING_LINES.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
              <p className="mt-6 text-[0.75rem] text-[color:var(--color-rule)]">
                Planned public pricing: $49/mo · Agency tier $99/mo
              </p>
              <a href={STRIPE_PAYMENT_LINK} className="btn btn-primary mt-5">
                Lock in $29/mo
              </a>
            </div>
          </div>
          <p className="mt-8 text-[0.85rem]">
            The free tier is genuinely free. The paid tier is for when you send proposals to
            real clients and want them to look like it.
          </p>
        </Section>

        {/* ---------- 7. faq ---------- */}
        <Section title="FAQ">
          <div className="max-w-3xl border-t-2 border-[color:var(--color-ink)]">
            {FAQ.map(([q, a]) => (
              <details key={q} className="border-b-2 border-[color:var(--color-ink)]">
                <summary className="py-5 pr-6 font-bold text-[0.95rem]">{q}</summary>
                <p className="prose pb-6">{a}</p>
              </details>
            ))}
          </div>
        </Section>

        {/* ---------- 8. waitlist ---------- */}
        <Section id="waitlist" title="Get early access.">
          <WaitlistForm />
        </Section>
      </main>

      <footer className="wrap border-t-2 border-[color:var(--color-ink)] py-8 text-[0.78rem] text-[color:var(--color-rule)]">
        <p>
          Aeto — proposals that win projects and kill scope creep. ·{" "}
          <a href="mailto:hello@aeto.ai" className="underline">
            hello@aeto.ai
          </a>{" "}
          · Built by a solo dev. Replies personally.
        </p>
      </footer>
    </>
  );
}
