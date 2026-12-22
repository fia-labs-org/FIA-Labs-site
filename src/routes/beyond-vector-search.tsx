// Companion explainer to /what-is-symbolic-ai and /audit-ai-agent-decisions.
// Offered as a candidate alongside AI Search Visibility's calendar; not a claimed row.
import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/json-ld";
import { PageFrame } from "@/components/page-frame";
import { FIA_ORG_ID, pageHead } from "@/lib/site";

const ORIGIN = "https://federatedintel.ai";
const PATH = "/beyond-vector-search";
const URL = `${ORIGIN}${PATH}`;
const TITLE = "Beyond Vector Search: Why RAG Breaks on High-Stakes Structured Work | FIA Labs";
const H1 = "Beyond vector search: why retrieval breaks on high-stakes structured work";
const DESCRIPTION =
  "Why vector search and RAG struggle with tables, identifiers and exact citations, and how governed neuro-symbolic reasoning keeps AI answers traceable.";

const ANSWER =
  "Vector search finds passages that are similar in meaning to a question. That works well for loose prose, but it can break down on high-stakes structured work: tables and figures lose their structure when split into chunks, exact identifiers and citations may not match on similarity, answers that need several linked sources can miss a link, and a retrieved chunk is not a precise citation to a cell or clause. Governed neuro-symbolic reasoning adds what retrieval alone does not give: preserved structure, explicit rules applied in steps a person can follow, and a clear split between what the record establishes, what is inferred and what is missing. FIA Labs builds governed desks on that discipline. Human judgment remains the authority.";

export const BEYOND_VECTOR_FAQS = [
  {
    q: "Why does RAG fail on tables and structured documents?",
    a: "When a table, figure or schedule is split into chunks, rows, columns and headings often come apart. Similarity search then retrieves a fragment of text, not the cell, row or clause that would actually support a claim. Identifiers and exact citations can also fail to match on meaning, so a fluent answer can rest on the wrong part of the file.",
  },
  {
    q: "What is the difference between process auditability and evidentiary auditability?",
    a: "A process log shows that a step ran and who approved it. Evidentiary auditability shows that each claim traces to the exact source that supports it, and that missing material is marked. A complete log is not the same as a supported answer.",
  },
  {
    q: "What is neuro-symbolic AI?",
    a: "Neuro-symbolic AI combines neural methods, which read messy language, with symbolic methods, which represent knowledge as explicit rules and apply them in steps a person can follow. FIA Labs uses this pairing so a generation engine can propose and a symbolic engine can test.",
  },
  {
    q: "Does neuro-symbolic AI replace vector search?",
    a: "No. Retrieval still belongs where it finds relevant prose quickly. The point is governance and traceability: structure preserved, rules applied openly, and evidence, inference and gap kept apart. Hybrid approaches are common.",
  },
  {
    q: "How can I check whether an AI answer is supported by the source?",
    a: "For each claim, ask whether you can point to the exact passage, cell or clause; whether structure was preserved; whether identifiers were matched exactly; whether missing material is listed; whether inference is labelled as inference; and whether a person with authority signed off.",
  },
  {
    q: "Does FIA Labs sell a retrieval or governance platform?",
    a: "No. FIA Labs builds governed specialist desks, for law, medicine, finance, executive decisions and other fields. This page is a method explainer, not a product pitch for a retrieval or governance platform.",
  },
] as const;

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${URL}#article`,
      headline: H1,
      description: DESCRIPTION,
      url: URL,
      mainEntityOfPage: URL,
      inLanguage: "en",
      datePublished: "2026-12-22",
      dateModified: "2026-12-22",
      author: { "@id": FIA_ORG_ID },
      publisher: { "@id": FIA_ORG_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "FIA Labs", item: `${ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "Beyond vector search", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
      mainEntity: BEYOND_VECTOR_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

const CHECKLIST = `[ ] Each claim points to an exact passage, cell or clause
[ ] Tables, schedules and figures kept as structure, not loose text
[ ] Identifiers, citations and clause numbers matched exactly
[ ] Linked sources that the answer needed are present
[ ] Missing material listed as a gap, not treated as absence of a fact
[ ] Inference labelled as inference, not as evidence
[ ] Human sign-off recorded, on the record the answer used`;

export const Route = createFileRoute("/beyond-vector-search")({
  head: () => pageHead(TITLE, DESCRIPTION, PATH),
  component: BeyondVectorSearchPage,
});

function H2({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="mt-14 font-display text-3xl tracking-tight">
      {children}
    </h2>
  );
}
function H3({ children }: { children: ReactNode }) {
  return <h3 className="mt-8 font-display text-xl tracking-tight">{children}</h3>;
}
function P({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-base leading-relaxed text-muted">{children}</p>;
}
function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-fg underline underline-offset-4">
      {children}
    </a>
  );
}

function BeyondVectorSearchPage() {
  return (
    <PageFrame index="Explainer" title={H1} dek={ANSWER}>
      <JsonLd data={JSON_LD} />
      <article className="mx-auto max-w-3xl px-5 py-12 md:px-8">
        <P>
          Most writing on the limits of retrieval-augmented generation is engineering advice: better
          chunking, hybrid search, reranking. Those steps can help. This page asks the question a
          reviewer, auditor, regulator or court asks afterwards: can each claim be traced to the
          exact passage, cell or clause that supports it, and is what the record does not say marked
          as missing? Retrieval finds similar text. High-stakes work needs structure preserved,
          rules applied openly, and evidence, inference and gap kept apart.
        </P>

        <H2>What vector search and RAG do well</H2>
        <P>
          Vector search encodes a question and a collection of passages as numbers, then finds the
          passages whose meaning is closest to the question. It is good at loose prose: a policy
          note, a letter, a meeting record, a literature abstract. Across a large collection it can
          surface relevant writing quickly, including wording that does not match the query word for
          word.
        </P>
        <P>
          RAG uses that retrieval as the first step. The model is given the retrieved passages and
          asked to answer from them rather than from memory alone. For many everyday tasks that is a
          reasonable design. The failure is not that similarity search is useless. The failure is
          treating a similar passage as if it were a precise citation, and treating a fluent answer
          as if the structure of the file had survived the journey.
        </P>

        <H2>Where it breaks on structured, high-stakes records</H2>
        <P>
          Structured files are not bags of sentences. A contract schedule, a lab table, a financial
          note, a clause map and a citation list all depend on position, identifiers and links.
          Similarity is a poor substitute for those.
        </P>

        <H3>Tables, figures and structure lost in chunking</H3>
        <P>
          Before retrieval, documents are usually split into chunks. A table that made sense as rows
          under headings can become a sequence of fragments: a header in one chunk, a row in
          another, a footnote in a third. Figures and captions separate. Once the grid is gone, the
          system is matching language, not cells. An answer can quote a number that appeared near
          the right heading and still attach it to the wrong row.
        </P>

        <H3>Exact identifiers, citations and clause numbers</H3>
        <P>
          High-stakes files are full of things that must match exactly: a party name, a case
          citation, a clause number, a sample ID, an account code. Vector similarity is built for
          meaning, not for identity. “Clause 14.2” can sit near other numbered clauses in embedding
          space. A citation that differs by a digit can still look close. The assistant then sounds
          specific while pointing at the wrong object.
        </P>

        <H3>Questions that need several linked sources</H3>
        <P>
          Many real questions are not answered in one paragraph. A definition in an exhibit, a
          figure in a schedule, a later amendment and a covering clause may all be required. If
          retrieval returns the most similar chunks independently, a needed link can be missing and
          the model will still write a complete-sounding paragraph. Multi-hop structure is not the
          same as “several relevant passages.”
        </P>

        <H3>A chunk is not a citation</H3>
        <P>
          Traceability afterwards is not “we retrieved something related.” It is: this claim rests
          on this passage, this cell, this clause. A retrieved chunk, even a well-ranked one, is a
          window on a file. It is not a pinpoint. Reviewers need the pointer a person would use in
          a footnote or a working paper, not a fragment index.
        </P>

        <H3>Silence looks like absence</H3>
        <P>
          Retrieval returns what it found. It does not, by itself, tell you what it did not find.
          If a schedule has no termination fee, an assistant that never saw the empty cell may
          invent a number, or it may stay quiet and leave the reader to treat silence as a finding.
          In FIA’s method that missing material is a gap: what the record does not establish, named
          as such, not filled and not implied. See{" "}
          <Link to="/method" className="text-fg underline underline-offset-4">
            the method
          </Link>
          .
        </P>

        <P>A worked example, fictional and labelled as such:</P>
        <blockquote className="mt-4 border-l-2 border-border pl-4 text-base leading-relaxed text-muted">
          <p>
            <strong className="font-medium text-fg">File (fictional):</strong> a services agreement
            with a narrative fees clause and a table in Schedule B setting yearly amounts.
          </p>
          <p className="mt-2">
            <strong className="font-medium text-fg">What retrieval did:</strong> it returned a chunk
            of the narrative clause that mentions a “monthly fee,” because that language was close
            to the question.
          </p>
          <p className="mt-2">
            <strong className="font-medium text-fg">What the answer said:</strong> it reported one
            fee, cited “the retrieved passage,” and did not mention Schedule B, row 3, column “Year
            2,” where the governing amount actually sits.
          </p>
          <p className="mt-2">
            <strong className="font-medium text-fg">What it missed:</strong> clause 14.2, which
            defines “fee” by reference to Schedule B; an amendment in Exhibit C; and the fact that
            the schedule has no termination fee. That last point is a gap, not evidence that no
            termination fee exists in the wider file.
          </p>
        </blockquote>
        <P>
          The review finding is not “the model cannot read.” It is that similarity recovered
          related prose, structure did not survive, the identifier was not matched, and silence was
          not marked as a gap.
        </P>

        <H2>Process auditability is not evidentiary auditability</H2>
        <P>
          A process log can show that a retrieval step ran, which index was queried, which chunks
          were returned, and who approved the output. That is useful. It answers whether the system
          followed its own procedure. It does not answer whether each claim is supported by the
          record.
        </P>
        <P>
          Evidentiary auditability is the stricter test: can this statement be traced to the exact
          source that supports it, and is missing material marked? A complete approval trail can
          still sit on top of an unsupported sentence. For reconstructing a decision and testing
          the approval, see{" "}
          <Link to="/audit-ai-agent-decisions" className="text-fg underline underline-offset-4">
            how to audit AI agent decisions
          </Link>
          . That guide is about the chain of action. This page is about whether the inputs that
          chain used actually preserved the file.
        </P>

        <H2>What governed neuro-symbolic reasoning adds</H2>
        <P>
          Combining neural and symbolic methods is often called neuro-symbolic AI. The neural side
          reads messy language. The symbolic side holds explicit rules and applies them in steps a
          person can follow. For a plain definition, see{" "}
          <Link to="/what-is-symbolic-ai" className="text-fg underline underline-offset-4">
            what is symbolic AI?
          </Link>
          . Governance here means the working is showable, and that evidence, inference and gap stay
          on separate lines. It is a discipline for the desk, not a claim to sell a platform.
        </P>

        <H3>Preserving structure</H3>
        <P>
          High-stakes files need to remain documents with sections, tables, rows and cells, not
          only a pile of similar snippets. When structure is kept, a claim can point at a cell or a
          clause instead of a chunk. FIA desks are built to work on the file in front of you with
          that reconstruction in mind. This page does not describe a particular store or retrieval
          stack; the live method is the dual-engine discipline on{" "}
          <Link to="/method" className="text-fg underline underline-offset-4">
            /method
          </Link>
          .
        </P>

        <H3>Explicit rules and sequential reasoning</H3>
        <P>
          A generation engine proposes. A symbolic engine tests the proposal against domain rules,
          logic and precedent. That second pass is{" "}
          <Link to="/method" className="text-fg underline underline-offset-4">
            symbolic arbitration
          </Link>
          . Sequential reasoning then shows the steps. If the working cannot be shown, the answer
          is not ready for this kind of work.
        </P>

        <H3>Evidence, inference, gap</H3>
        <P>
          Evidence is what the record establishes. Inference is what may reasonably be drawn from
          it. Gap is what the record does not establish, or what material is absent. Keeping the
          three apart is how a fluent paragraph is stopped from becoming a finding. Retrieval that
          cannot name a gap will either fill it or hide it. The desks are built not to do either.
          Human judgment remains the authority.
        </P>

        <H2>Where retrieval still belongs</H2>
        <P>
          None of this is an argument for banning vector search. Hybrid approaches are common, and
          similarity remains a good way to find relevant prose in a large collection. The point is
          what happens after a passage is found: whether structure survived, whether identifiers
          were matched, whether the citation is exact, and whether missing material is listed.
          Governance and traceability are the test, not a preference for one retrieval technique.
        </P>

        <H2>A short check for any AI answer on a structured file</H2>
        <P>Copy this into the file you are reviewing.</P>
        <pre className="mt-4 overflow-x-auto border border-border p-4 font-mono text-[0.8rem] leading-relaxed text-muted">
          <code>{CHECKLIST}</code>
        </pre>
        <P>
          If any box fails, the answer is not yet in a form a reviewer can stand behind, however
          confident it sounds. For the full decision chain — trigger, versions, inputs, proposal,
          approval, action — use the{" "}
          <Link to="/audit-ai-agent-decisions" className="text-fg underline underline-offset-4">
            audit guide
          </Link>
          .
        </P>

        <H2>How FIA desks apply this</H2>
        <P>
          FIA Labs builds governed specialist desks, not a retrieval product and not a
          governance-control platform. Each desk owns a domain. Dual engines split the work; show
          working sets out what a conclusion depends on; evidence, inference and gap stay on
          separate lines.
        </P>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted">
          <li>
            Legal files, including citations that must match:{" "}
            <A href="https://legalintel.ai">LIA Pro, LIA SC and LIA Chambers</A> (
            <A href="https://pro.legalintel.ai">open LIA Pro</A>
            ). See also{" "}
            <A href="https://legalintel.ai/verify-case-citations">verify case citations</A>.
          </li>
          <li>
            Medical literature, for practitioners and researchers only:{" "}
            <A href="https://medicalintel.org">MIA</A>. Not medical advice.
          </li>
          <li>
            Finance and board reporting: <A href="https://cfosentinel.pro">CFO Sentinel</A>.
          </li>
          <li>
            Decision memos and board packs: <A href="https://execmind.app">ExecMind</A> (
            <A href="https://pro.execmind.app">open ExecMind</A>).
          </li>
        </ul>
        <P>
          See also{" "}
          <Link to="/what-is-symbolic-ai" className="text-fg underline underline-offset-4">
            what is symbolic AI?
          </Link>
          ,{" "}
          <Link to="/method" className="text-fg underline underline-offset-4">
            the method
          </Link>
          ,{" "}
          <Link to="/research" className="text-fg underline underline-offset-4">
            research
          </Link>
          ,{" "}
          <Link to="/work" className="text-fg underline underline-offset-4">
            the desks
          </Link>{" "}
          and{" "}
          <Link
            to="/work/$slug"
            params={{ slug: "lia" }}
            className="text-fg underline underline-offset-4"
          >
            Legal Intel
          </Link>
          .
        </P>

        <H2 id="faq">Frequently asked questions</H2>
        <dl className="mt-6 divide-y divide-border border-y border-border">
          {BEYOND_VECTOR_FAQS.map((item) => (
            <div key={item.q} className="py-5">
              <dt className="font-display text-xl">{item.q}</dt>
              <dd className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.a}</dd>
            </div>
          ))}
        </dl>

        <aside className="mt-14 border border-border bg-surface p-6 md:p-8">
          <p className="text-base leading-relaxed text-fg">
            Try a governed desk on your own file: 150 free credits, no card.
          </p>
          <div className="mt-5 flex flex-wrap gap-5 text-sm">
            <A href="https://pro.legalintel.ai">LIA Pro</A>
            <A href="https://cfosentinel.pro">CFO Sentinel</A>
            <A href="https://pro.execmind.app">ExecMind</A>
          </div>
        </aside>
      </article>
    </PageFrame>
  );
}
