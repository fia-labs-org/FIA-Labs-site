import { u as FIA_ORG_ID } from "./site-DzHDP_Sq.mjs";
import { q as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as PageFrame } from "./page-frame-DwFh0oLd.mjs";
import { a as PATH, i as DESCRIPTION$1, r as BEYOND_VECTOR_FAQS } from "./router-Cy05Pllw.mjs";
import { t as JsonLd } from "./json-ld-2dnvi90N.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/beyond-vector-search-CDYBFkXq.js
var import_jsx_runtime = require_jsx_runtime();
var ORIGIN = "https://federatedintel.ai";
var URL = `${ORIGIN}${PATH}`;
var H1 = "Beyond vector search: why retrieval breaks on high-stakes structured work";
var ANSWER = "Vector search finds passages that are similar in meaning to a question. That works well for loose prose, but it can break down on high-stakes structured work: tables and figures lose their structure when split into chunks, exact identifiers and citations may not match on similarity, answers that need several linked sources can miss a link, and a retrieved chunk is not a precise citation to a cell or clause. Governed neuro-symbolic reasoning adds what retrieval alone does not give: preserved structure, explicit rules applied in steps a person can follow, and a clear split between what the record establishes, what is inferred and what is missing. FIA Labs builds governed desks on that discipline. Human judgment remains the authority.";
var JSON_LD = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "Article",
			"@id": `${URL}#article`,
			headline: H1,
			description: DESCRIPTION$1,
			url: URL,
			mainEntityOfPage: URL,
			inLanguage: "en",
			datePublished: "2026-12-22",
			dateModified: "2026-12-22",
			author: { "@id": FIA_ORG_ID },
			publisher: { "@id": FIA_ORG_ID }
		},
		{
			"@type": "BreadcrumbList",
			itemListElement: [{
				"@type": "ListItem",
				position: 1,
				name: "FIA Labs",
				item: `${ORIGIN}/`
			}, {
				"@type": "ListItem",
				position: 2,
				name: "Beyond vector search",
				item: URL
			}]
		},
		{
			"@type": "FAQPage",
			"@id": `${URL}#faq`,
			url: URL,
			mainEntity: BEYOND_VECTOR_FAQS.map((item) => ({
				"@type": "Question",
				name: item.q,
				acceptedAnswer: {
					"@type": "Answer",
					text: item.a
				}
			}))
		}
	]
};
var CHECKLIST = `[ ] Each claim points to an exact passage, cell or clause
[ ] Tables, schedules and figures kept as structure, not loose text
[ ] Identifiers, citations and clause numbers matched exactly
[ ] Linked sources that the answer needed are present
[ ] Missing material listed as a gap, not treated as absence of a fact
[ ] Inference labelled as inference, not as evidence
[ ] Human sign-off recorded, on the record the answer used`;
function H2({ children, id }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		id,
		className: "mt-14 font-display text-3xl tracking-tight",
		children
	});
}
function H3({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
		className: "mt-8 font-display text-xl tracking-tight",
		children
	});
}
function P({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-3 text-base leading-relaxed text-muted",
		children
	});
}
function A({ href, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		className: "text-fg underline underline-offset-4",
		children
	});
}
function BeyondVectorSearchPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageFrame, {
		index: "Explainer",
		title: H1,
		dek: ANSWER,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JsonLd, { data: JSON_LD }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "mx-auto max-w-3xl px-5 py-12 md:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(P, { children: "Most writing on the limits of retrieval-augmented generation is engineering advice: better chunking, hybrid search, reranking. Those steps can help. This page asks the question a reviewer, auditor, regulator or court asks afterwards: can each claim be traced to the exact passage, cell or clause that supports it, and is what the record does not say marked as missing? Retrieval finds similar text. High-stakes work needs structure preserved, rules applied openly, and evidence, inference and gap kept apart." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H2, { children: "What vector search and RAG do well" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(P, { children: "Vector search encodes a question and a collection of passages as numbers, then finds the passages whose meaning is closest to the question. It is good at loose prose: a policy note, a letter, a meeting record, a literature abstract. Across a large collection it can surface relevant writing quickly, including wording that does not match the query word for word." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(P, { children: "RAG uses that retrieval as the first step. The model is given the retrieved passages and asked to answer from them rather than from memory alone. For many everyday tasks that is a reasonable design. The failure is not that similarity search is useless. The failure is treating a similar passage as if it were a precise citation, and treating a fluent answer as if the structure of the file had survived the journey." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H2, { children: "Where it breaks on structured, high-stakes records" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(P, { children: "Structured files are not bags of sentences. A contract schedule, a lab table, a financial note, a clause map and a citation list all depend on position, identifiers and links. Similarity is a poor substitute for those." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H3, { children: "Tables, figures and structure lost in chunking" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(P, { children: "Before retrieval, documents are usually split into chunks. A table that made sense as rows under headings can become a sequence of fragments: a header in one chunk, a row in another, a footnote in a third. Figures and captions separate. Once the grid is gone, the system is matching language, not cells. An answer can quote a number that appeared near the right heading and still attach it to the wrong row." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H3, { children: "Exact identifiers, citations and clause numbers" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(P, { children: "High-stakes files are full of things that must match exactly: a party name, a case citation, a clause number, a sample ID, an account code. Vector similarity is built for meaning, not for identity. “Clause 14.2” can sit near other numbered clauses in embedding space. A citation that differs by a digit can still look close. The assistant then sounds specific while pointing at the wrong object." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H3, { children: "Questions that need several linked sources" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(P, { children: "Many real questions are not answered in one paragraph. A definition in an exhibit, a figure in a schedule, a later amendment and a covering clause may all be required. If retrieval returns the most similar chunks independently, a needed link can be missing and the model will still write a complete-sounding paragraph. Multi-hop structure is not the same as “several relevant passages.”" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H3, { children: "A chunk is not a citation" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(P, { children: "Traceability afterwards is not “we retrieved something related.” It is: this claim rests on this passage, this cell, this clause. A retrieved chunk, even a well-ranked one, is a window on a file. It is not a pinpoint. Reviewers need the pointer a person would use in a footnote or a working paper, not a fragment index." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H3, { children: "Silence looks like absence" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(P, { children: [
					"Retrieval returns what it found. It does not, by itself, tell you what it did not find. If a schedule has no termination fee, an assistant that never saw the empty cell may invent a number, or it may stay quiet and leave the reader to treat silence as a finding. In FIA’s method that missing material is a gap: what the record does not establish, named as such, not filled and not implied. See",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/method",
						className: "text-fg underline underline-offset-4",
						children: "the method"
					}),
					"."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(P, { children: "A worked example, fictional and labelled as such:" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
					className: "mt-4 border-l-2 border-border pl-4 text-base leading-relaxed text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "font-medium text-fg",
							children: "File (fictional):"
						}), " a services agreement with a narrative fees clause and a table in Schedule B setting yearly amounts."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "font-medium text-fg",
								children: "What retrieval did:"
							}), " it returned a chunk of the narrative clause that mentions a “monthly fee,” because that language was close to the question."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "font-medium text-fg",
								children: "What the answer said:"
							}), " it reported one fee, cited “the retrieved passage,” and did not mention Schedule B, row 3, column “Year 2,” where the governing amount actually sits."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "font-medium text-fg",
								children: "What it missed:"
							}), " clause 14.2, which defines “fee” by reference to Schedule B; an amendment in Exhibit C; and the fact that the schedule has no termination fee. That last point is a gap, not evidence that no termination fee exists in the wider file."]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(P, { children: "The review finding is not “the model cannot read.” It is that similarity recovered related prose, structure did not survive, the identifier was not matched, and silence was not marked as a gap." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H2, { children: "Process auditability is not evidentiary auditability" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(P, { children: "A process log can show that a retrieval step ran, which index was queried, which chunks were returned, and who approved the output. That is useful. It answers whether the system followed its own procedure. It does not answer whether each claim is supported by the record." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(P, { children: [
					"Evidentiary auditability is the stricter test: can this statement be traced to the exact source that supports it, and is missing material marked? A complete approval trail can still sit on top of an unsupported sentence. For reconstructing a decision and testing the approval, see",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/audit-ai-agent-decisions",
						className: "text-fg underline underline-offset-4",
						children: "how to audit AI agent decisions"
					}),
					". That guide is about the chain of action. This page is about whether the inputs that chain used actually preserved the file."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H2, { children: "What governed neuro-symbolic reasoning adds" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(P, { children: [
					"Combining neural and symbolic methods is often called neuro-symbolic AI. The neural side reads messy language. The symbolic side holds explicit rules and applies them in steps a person can follow. For a plain definition, see",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/what-is-symbolic-ai",
						className: "text-fg underline underline-offset-4",
						children: "what is symbolic AI?"
					}),
					". Governance here means the working is showable, and that evidence, inference and gap stay on separate lines. It is a discipline for the desk, not a claim to sell a platform."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H3, { children: "Preserving structure" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(P, { children: [
					"High-stakes files need to remain documents with sections, tables, rows and cells, not only a pile of similar snippets. When structure is kept, a claim can point at a cell or a clause instead of a chunk. FIA desks are built to work on the file in front of you with that reconstruction in mind. This page does not describe a particular store or retrieval stack; the live method is the dual-engine discipline on",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/method",
						className: "text-fg underline underline-offset-4",
						children: "/method"
					}),
					"."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H3, { children: "Explicit rules and sequential reasoning" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(P, { children: [
					"A generation engine proposes. A symbolic engine tests the proposal against domain rules, logic and precedent. That second pass is",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/method",
						className: "text-fg underline underline-offset-4",
						children: "symbolic arbitration"
					}),
					". Sequential reasoning then shows the steps. If the working cannot be shown, the answer is not ready for this kind of work."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H3, { children: "Evidence, inference, gap" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(P, { children: "Evidence is what the record establishes. Inference is what may reasonably be drawn from it. Gap is what the record does not establish, or what material is absent. Keeping the three apart is how a fluent paragraph is stopped from becoming a finding. Retrieval that cannot name a gap will either fill it or hide it. The desks are built not to do either. Human judgment remains the authority." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H2, { children: "Where retrieval still belongs" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(P, { children: "None of this is an argument for banning vector search. Hybrid approaches are common, and similarity remains a good way to find relevant prose in a large collection. The point is what happens after a passage is found: whether structure survived, whether identifiers were matched, whether the citation is exact, and whether missing material is listed. Governance and traceability are the test, not a preference for one retrieval technique." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H2, { children: "A short check for any AI answer on a structured file" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(P, { children: "Copy this into the file you are reviewing." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "mt-4 overflow-x-auto border border-border p-4 font-mono text-[0.8rem] leading-relaxed text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: CHECKLIST })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(P, { children: [
					"If any box fails, the answer is not yet in a form a reviewer can stand behind, however confident it sounds. For the full decision chain — trigger, versions, inputs, proposal, approval, action — use the",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/audit-ai-agent-decisions",
						className: "text-fg underline underline-offset-4",
						children: "audit guide"
					}),
					"."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H2, { children: "How FIA desks apply this" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(P, { children: "FIA Labs builds governed specialist desks, not a retrieval product and not a governance-control platform. Each desk owns a domain. Dual engines split the work; show working sets out what a conclusion depends on; evidence, inference and gap stay on separate lines." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							"Legal files, including citations that must match:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(A, {
								href: "https://legalintel.ai",
								children: "LIA Pro, LIA SC and LIA Chambers"
							}),
							" (",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(A, {
								href: "https://pro.legalintel.ai",
								children: "open LIA Pro"
							}),
							"). See also",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(A, {
								href: "https://legalintel.ai/verify-case-citations",
								children: "verify case citations"
							}),
							"."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							"Medical literature, for practitioners and researchers only:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(A, {
								href: "https://medicalintel.org",
								children: "MIA"
							}),
							". Not medical advice."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							"Finance and board reporting: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(A, {
								href: "https://cfosentinel.pro",
								children: "CFO Sentinel"
							}),
							"."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							"Decision memos and board packs: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(A, {
								href: "https://execmind.app",
								children: "ExecMind"
							}),
							" (",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(A, {
								href: "https://pro.execmind.app",
								children: "open ExecMind"
							}),
							")."
						] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(P, { children: [
					"See also",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/what-is-symbolic-ai",
						className: "text-fg underline underline-offset-4",
						children: "what is symbolic AI?"
					}),
					",",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/method",
						className: "text-fg underline underline-offset-4",
						children: "the method"
					}),
					",",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/research",
						className: "text-fg underline underline-offset-4",
						children: "research"
					}),
					",",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/work",
						className: "text-fg underline underline-offset-4",
						children: "the desks"
					}),
					" ",
					"and",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/work/$slug",
						params: { slug: "lia" },
						className: "text-fg underline underline-offset-4",
						children: "Legal Intel"
					}),
					"."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H2, {
					id: "faq",
					children: "Frequently asked questions"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "mt-6 divide-y divide-border border-y border-border",
					children: BEYOND_VECTOR_FAQS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-display text-xl",
							children: item.q
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-2 text-[0.95rem] leading-relaxed text-muted",
							children: item.a
						})]
					}, item.q))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "mt-14 border border-border bg-surface p-6 md:p-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base leading-relaxed text-fg",
						children: "Try a governed desk on your own file: 150 free credits, no card."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex flex-wrap gap-5 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(A, {
								href: "https://pro.legalintel.ai",
								children: "LIA Pro"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(A, {
								href: "https://cfosentinel.pro",
								children: "CFO Sentinel"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(A, {
								href: "https://pro.execmind.app",
								children: "ExecMind"
							})
						]
					})]
				})
			]
		})]
	});
}
//#endregion
export { BeyondVectorSearchPage as component };
