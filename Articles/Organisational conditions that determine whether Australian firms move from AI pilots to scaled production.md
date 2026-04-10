# Organisational conditions that determine whether Australian firms move from AI pilots to scaled production

**Date of research:** 8 Mar 2026  
**Researcher:** GPT-5.2 Thinking  
**Scope note:** Australia-only evidence prioritised; medium and large organisations prioritised; 2023–present unless earlier context was needed.

## Executive summary

Verified Australian evidence consistently points to an execution gap: many organisations report benefits from AI, but far fewer can repeatedly convert pilots into production deployments at meaningful scale. citeturn17view0turn6view0

Across Tier 1–2 sources, the strongest determinants that separate “scaled” from “stalled” are not model choice; they are (a) data/integration foundations, (b) governance that can withstand autonomy and regulated risk, (c) an operating model that assigns business ownership and measures outcomes, and (d) workforce capability embedded into the rollout rather than treated as optional change management. citeturn6view3turn16view0turn6view2turn17view0turn6view4

Null hypothesis (credible): pilots do **not** scale because many pilots are intentionally exploratory, underfunded, or constrained by risk appetite; “stalling” may reflect rational risk management rather than failure. Evidence partially supports this (regulated-sector caution; privacy/regulator interventions), but it does not explain the scale of integration/ROI measurement deficits reported across Australian organisations. citeturn6view2turn6view3turn18view1turn6view0

## Definitions and analytical framework

### Working definitions used in this report

**Pilot**: a limited-scope deployment (often a proof-of-concept or small controlled trial) where the organisation is still validating feasibility, risk, data access, user acceptance, and baseline outcomes.

**Production**: a deployed capability used in day-to-day operations with defined support, monitoring, controls, and accountable owners.

**Scaled production** (operational definition): production deployment that is (i) rolled out beyond a small cohort/single team, (ii) integrated with core systems/data flows, (iii) governed under the organisation’s risk/compliance model, and (iv) measured with operational KPIs beyond anecdote. This “scale vs. stall” framing is explicit in Australian survey reporting and regulator commentary. citeturn17view0turn6view2turn18view3

### Causal model (hypothesis-led)

```mermaid
flowchart TD
  A[Pilot idea or PoC] --> B{Clear business owner + KPI?}
  B -- No --> S1[Stall: tech demo / no adoption pull]
  B -- Yes --> C{Data access + integration feasible?}
  C -- No --> S2[Stall: siloed/legacy data + integration cost]
  C -- Yes --> D{Governance + risk controls defined?}
  D -- No --> S3[Stall/rollback: privacy, consumer harm, QA failures]
  D -- Yes --> E{Operating model ready? (support, monitoring, training)}
  E -- No --> S4[Stall: cannot sustain production]
  E -- Yes --> F[Scaled production rollout]
```

This is a synthesis (Inference) built to test the user’s core hypotheses against Australian evidence.

## Evidence on determinants

### Quantitative claims register with provenance

All URLs are provided in code to preserve verifiability. All access dates: 8 Mar 2026.

| Quantitative claim | Original source (publisher, date) | URL | Direct excerpt (verbatim, minimal) | Evidence quality / caveats |
|---|---|---|---|---|
| 65% of Australian respondents intend to raise AI investment next year (vs 84% globally) | entity["organization","Deloitte Australia","professional services, au"], 12 Feb 2026 | `https://www.deloitte.com/au/en/about/press-room/australian-organisations-lag-global-peers-realising-ai-transformational-potential-120226.html` | “Only 65%… compared to… 84% globally.” citeturn14search1 | Self-reported survey; Australia subsample size not stated on press release page. citeturn14search1turn14search4 |
| 12% of Australian leaders report GenAI already transforming business/industry (vs 25% globally) | Deloitte Australia, 12 Feb 2026 | `https://www.deloitte.com/au/en/about/press-room/australian-organisations-lag-global-peers-realising-ai-transformational-potential-120226.html` | “just 12%… while… global… 25%.” citeturn14search1 | Same survey caveats; “transforming” is subjective. citeturn14search1turn14search4 |
| 28% of Australian orgs moved at least 40% of AI pilots into production | Deloitte Australia, 2026 AI report landing page | `https://www.deloitte.com/au/en/issues/generative-ai/state-of-ai-in-enterprise.html` | “28%… moved at least 40%… into production” citeturn17view0 | Strongly relevant; self-reported. citeturn17view0turn14search4 |
| 61% of Australian companies report improved efficiency from AI | Deloitte Australia, 2026 AI report landing page | `https://www.deloitte.com/au/en/issues/generative-ai/state-of-ai-in-enterprise.html` | “61%… reporting improved efficiency.” citeturn17view0 | “Improved efficiency” is self-assessed; may overstate realised value vs measured ROI. citeturn17view0turn6view3 |
| 69% of Australian orgs are using autonomous AI agents; only 22% have advanced agent governance models | Deloitte Australia, 2026 AI report landing page | `https://www.deloitte.com/au/en/issues/generative-ai/state-of-ai-in-enterprise.html` | “About 69%… using autonomous AI agents… only 22%… advanced agent governance” citeturn17view0 | “Using” may include narrow/internal use; governance maturity self-reported. citeturn17view0turn6view2 |
| 88% of Australian survey respondents report difficulties integrating AI with existing systems; 93% unable to effectively measure ROI | entity["organization","Governance Institute of Australia","governance body, australia"] survey report, Apr 2025 | `https://www.governanceinstitute.com.au/app/uploads/2025/04/AI-deployment-and-governance.pdf` | “93 per cent… unable… measure… ROI… 88 per cent… difficulties integrating” citeturn6view3 | n=344 professionals; cross-industry; not limited to large firms; still directly on “integration” and “measurement” blockers. citeturn6view3 |
| RBA reports AI adoption “piecemeal”, “employee-led”; returns “mixed” (qualitative but central) | entity["organization","Reserve Bank of Australia","central bank"] Bulletin, Nov 2025 | `https://www.rba.gov.au/publications/bulletin/2025/nov/technology-investment-and-ai-what-are-firms-telling-us.html` | “adoption… relatively piecemeal… employee-led… returns… mixed” citeturn6view0 | Not a percentage, but high evidentiary weight (central bank synthesis). Sample skew towards larger firms acknowledged by RBA. citeturn6view0 |
| ASIC reviewed 23 licensees and found governance may lag adoption (governance gap) | entity["organization","Australian Securities & Investments Commission","financial regulator, au"], 29 Oct 2024 | `https://download.asic.gov.au/media/mtllqjo0/rep-798-published-29-october-2024.pdf` | “reviewed… 23… licensees…” citeturn16view1 | The report’s core point is qualitative (gap risk), but review size matters for representativeness in regulated financial services. citeturn6view2turn16view1 |
| OAIC: Kmart deployed facial recognition across 28 stores (June 2020–July 2022) and ceased during investigation | entity["organization","Office of the Australian Information Commissioner","privacy regulator, au"], 18 Sep 2025 | `https://www.oaic.gov.au/news/media-centre/18-kmarts-use-of-facial-recognition-to-tackle-refund-fraud-unlawful%2C-privacy-commissioner-finds` | “capture the faces… entered 28… stores… ceased” citeturn18view0 | Regulator primary source; strong evidence of governance/privacy failure leading to cessation (rollback). citeturn18view0 |
| OAIC: Bunnings facial recognition covered 63 stores (Nov 2018–Nov 2021); Bunnings paused use pending outcome | OAIC, 19 Nov 2024 | `https://www.oaic.gov.au/news/media-centre/bunnings-breached-australians-privacy-with-facial-recognition-tool` | “entered 63… stores… paused its use” citeturn18view3 | Regulator primary source; earlier timeline used as context for governance and rollback dynamics. citeturn18view3 |
| Telstra pilot → rollout: 90% of employees using tool saved time; 20% less follow-up contact; rollout to all contact centre and store teams through 2024 | entity["company","Telstra","telecommunications, australia"] media release, 7 Feb 2024 | `https://www.telstra.com.au/aboutus/media/media-releases/telstra-scales-up-ai-adoption` | “90%… saved time… 20% less follow-up contact… extending… to all” citeturn6view4 | First-party metrics; still high value because it demonstrates a measured pilot-to-scale pathway with specific KPIs and integration claims. citeturn6view4 |
| Westpac global rollout after Australian pilot: 35,000 employees; pilot 15,000 | entity["company","Westpac Banking Corporation","bank, australia"] + independent trade press, 11 Feb 2026 | `https://www.finextra.com/newsarticle/47277/westpac-rolls-out-microsoft-copilot-to-global-workforce` | “35,000… rollout… pilot involving 15,000” citeturn8view1 | Trade press; numbers match Westpac’s own release; still not an audited productivity metric. citeturn8view0turn8view1 |
| CommBank Compass AI: >500,000 questions answered since July 2024; >3x faster | entity["company","Commonwealth Bank of Australia","bank, australia"] report PDF, Dec 2025 (posted Feb 2026) | `https://www.commbank.com.au/content/dam/commbank-assets/about-us/docs/our-approach-to-adopting-ai-december-2025.pdf` | “over 500,000… since… July 2024… over three times faster” citeturn8view2 | First-party; relevant because it links scale to knowledge-base integration and frontline workflow design. Independent verification not found for the specific metrics. citeturn8view2 |
| IAG: claims review times reduced by 60%; trained 150 “activators” to support rollout | entity["company","Insurance Australia Group","insurance, australia"] in trade journalism, 5 Dec 2024 | `https://www.itnews.com.au/news/iag-treats-generative-ai-as-an-inclusive-innovation-613649` | “reducing claims review times by 60 percent” / “trained 150 ‘activators’” citeturn10view0 | Trade press citing named COO; still not independently audited; but plausibly reliable as investor-day reporting. citeturn10view0 |
| QBE: 65% reduction in time to review submissions; scaling across operations | entity["company","QBE Insurance Group","insurance, australia"] media release, 31 Jul 2024 | `https://www.qbe.com/newsroom/news/qbe-scales-gen-ai-solutions-across-operations` | “65% reduction… time… review submissions… scale… across” citeturn10view1 | First-party; independently echoed in industry journalism with the same named executive quotation. citeturn12search3turn10view1 |
| ABC: CBA backtracked after job cuts attributed to AI voice-bot; 45 employees affected | entity["organization","ABC News","australian public broadcaster"], 21 Aug 2025 | `https://www.abc.net.au/news/2025-08-21/cba-backtracks-on-ai-job-cuts-as-chatbot-lifts-call-volumes/105679492` | “axe 45 roles… due to… AI… ‘error’” citeturn10view4 | High-quality journalism; direct evidence of a production rollout that backfired operationally and industrial-relations-wise. citeturn10view4 |
| Guardian: Deloitte partial refund re AI use in A$440,000 report | entity["organization","The Guardian","news outlet"], 6 Oct 2025 | `https://www.theguardian.com/australia-news/2025/oct/06/deloitte-to-pay-money-back-to-albanese-government-after-using-ai-in-440000-report` | “partial refund… over a $440,000 report… used… generative AI” citeturn11view0 | Strong cautionary tale; not a corporate “pilot” but demonstrates governance/QA defects causing rework and refund. citeturn11view0 |

### Enablers and blockers table

The table below maps the user’s core hypotheses to the strongest Australia-specific evidence, and flags what is verified vs inference.

| Determinant | Enabler pattern (what “scaled” orgs do) | Blocker pattern (what “stalled” orgs hit) | Best Australian evidence (Tier 1 first) | Status |
|---|---|---|---|---|
| Data readiness and systems integration | Modernise data estate; integrate across knowledge bases / operational systems; reduce friction to access trusted content | Legacy/siloed systems; integration work overwhelms pilot budget and timelines | Governance Institute reports 88% integration difficulty; Telstra explicitly attributes scaling to “modernisation of the data ecosystem”; RBA reports adoption “piecemeal”. citeturn6view3turn6view4turn6view0 | Verified on “integration is hard”; causality to scale is inference but consistent |
| Executive sponsorship and business ownership | Explicit senior ownership statements; investment in workforce enablement; rollout framed as business change, not IT | “Employee-led” tool use; no authoritative owners; pilots remain experiments | RBA notes employee-led adoption; Westpac and Telstra present enterprise-scale framing by accountable executives. citeturn6view0turn8view0turn6view4 | Partly verified; causal strength moderate |
| Governance maturity as a scaling prerequisite | Embed accountability, guardrails, intervention points; privacy/risk assessed before rollout | Regulatory interventions; consumer/privacy harm risk; rollback/cessation | Deloitte shows low advanced governance for autonomous agents; ASIC warns governance lag; OAIC shows privacy governance failures driving pause/cessation. citeturn17view0turn6view2turn18view1turn18view3 | Verified that governance gaps exist and trigger rollback |
| Skills shortage vs operating model design | Training is operationalised (activators, enterprise learning); workforce paired with tools; roles redesigned | Low/no training; inability to sustain adoption; “shadow AI” | Governance Institute reports training gaps (almost half no training; two-thirds no program); IAG uses activators model. citeturn6view3turn10view0 | Verified that training gaps exist; relative weight vs integration/ROI is inference |
| Narrow workflow use cases scale faster | Targeted, high-frequency workflows (call summaries, underwriting triage, knowledge lookup) scale with measurable KPIs | Overbroad “AI strategy” without a concrete workflow; unclear ROI | Telstra (call summary + knowledge search), QBE (underwriting review), CommBank (banker Q&A) all show workflow-level focus with metrics. citeturn6view4turn10view1turn8view2 | Verified in case evidence; generalisation is inference |
| Vendor-reported success rates overstate maturity | Stronger organisations treat vendor tools as components and build controls + measurement around them | Surveys show claimed adoption high but transformation low; ROI measurement weak | Deloitte: high “use” rates but low “transformation”; Governance Institute: 93% can’t measure ROI; RBA: mixed returns. citeturn17view0turn6view3turn6view0 | Verified mismatch; “vendor overstatement” remains hypothesis (needs direct study) |

## Comparative case analysis

### Scaled deployments in Australia

Each case below is Australian and shows evidence of moving beyond a pilot into broader rollout (“scaled production” as defined earlier). “Independent verification” is assessed conservatively.

| Organisation | Sector | Use case | Stage and timing | Named leader(s) | Claimed/measured benefit (from sources) | Independent verification? | Likely enabling conditions (inference; tied to evidence) |
|---|---|---|---|---|---|---|---|
| entity["company","Telstra","telecommunications, australia"] | Telco | GenAI tools for frontline: call notes summarisation + internal knowledge search | Pilot in 2023; rollout to all contact centre and store teams through 2024 citeturn6view4 | entity["people","Kim Krogh Andersen","telstra product & tech exec"] (quoted) citeturn6view4 | 90% of pilot users saved time; 20% less follow-up contact; scaling explicitly linked to data ecosystem modernisation citeturn6view4 | Partly (first-party metrics; no independent audit located) | Workflow specificity + measurable KPIs; stated data modernisation; implied governance/privacy controls |
| entity["company","Westpac Banking Corporation","bank, australia"] | Banking | Enterprise productivity AI assistant (Copilot) | Pilot with 15,000 employees (2025); global rollout to 35,000 employees + contractors (Feb 2026) citeturn8view1turn8view0 | entity["people","Andrew McMullan","westpac chief data & ai officer"] citeturn8view1turn8view0 | Scale metric (user base); paired with education + sandbox for experimentation citeturn8view0turn8view1 | Yes (trade press repeats rollout numbers) citeturn8view1 | Strong exec sponsorship; operating model investment (education, sandbox); risk-managed enterprise deployment |
| entity["company","Commonwealth Bank of Australia","bank, australia"] | Banking | Internal GenAI assistant for business bankers (knowledge base Q&A) | Rollout since July 2024; ongoing (reported Feb 2026) citeturn8view2turn7search1 | entity["people","Matt Comyn","cba ceo"] (AI workforce comments) citeturn19view0 | 500,000+ questions answered; >3x faster retrieval vs traditional methods citeturn8view2 | Partly (metrics are first-party; independent confirmation not found) | Tight workflow fit; curated knowledge base; explicit governance/skills program referenced in report (supports sustainment) |
| entity["company","Insurance Australia Group","insurance, australia"] | Insurance | GenAI used to reduce claims review time; “activators” rollout model | Reported at investor day; in-use by Dec 2024 citeturn10view0 | entity["people","Neil Morgan","iag chief operating officer"] citeturn10view0 | 60% reduction in claims review times; 150 trained “activators” citeturn10view0turn12search12 | Yes-ish (independent industry journalism corroborates “activators”) citeturn12search12 | Workforce enablement as operating model (activators); likely dependency on completed platform transformation (per COO) |
| entity["company","QBE Insurance Group","insurance, australia"] | Insurance | Cyber underwriting submission review assistant (GenAI) | Launched Dec 2023; extended to Europe Apr 2024; scaling across operations (Jul 2024) citeturn10view1turn12search3 | entity["people","Matt Mansour","qbe tech & ops executive"] citeturn10view1turn12search3 | 65% reduction in time to review submissions citeturn10view1turn12search3 | Yes (industry journalism repeats the claim and context) citeturn12search3 | Narrow, high-volume workflow; staged geographic expansion; explicit “responsible use” positioning |
| entity["company","InfraBuild","steel manufacturer, australia"] | Manufacturing / steel | Robotic/AI-enabled bundle tagging (safety + traceability) | In operation at Sydney Rolling Mill (reported Nov–Dec 2024; ongoing) citeturn21search0turn21search12turn21search3 | entity["people","Sharmy Francis","infrabuild innovation manager"] citeturn21search12 | Claimed 100% traceability and reduced ergonomic risk (industry podcast summary) citeturn21search3 | Partly (industry body + trade publication; “100%” not independently audited) citeturn21search12turn21search3 | Physical automation with clear safety KPI; constrained task scope; real-world integration with production line systems |

### Stalled, rolled back, or “limited maturity” examples in Australia

These are cases where the evidence shows pilots/rollouts that were paused, ceased, reversed, or evidently remain in pre-scale form due to governance, operational, or integration constraints.

| Organisation/cohort | Sector | Use case | What happened | Named person(s) | Evidence of stall/rollback | Likely causal factors (inference) |
|---|---|---|---|---|---|---|
| entity["company","Kmart Australia Limited","retail, australia"] | Retail | Facial recognition for refund fraud | Ceased operating during regulator investigation | entity["people","Carly Kind","australian privacy commissioner"] citeturn18view1 | OAIC states Kmart deployed FRT in 28 stores (2020–2022) and ceased the system when investigation began citeturn18view0turn18view1 | Governance/privacy risk assessment and proportionality failure; inadequate notice/consent; regulator action forces cessation |
| entity["company","Bunnings Group Limited","retail, australia"] | Retail | Facial recognition for crime/theft deterrence | Paused use pending investigation outcome; OAIC found privacy breaches (later review outcomes exist, but the pause is established) citeturn18view3 | Carly Kind citeturn18view3 | OAIC: captured faces entering 63 stores; Bunnings “paused its use… pending the outcome” citeturn18view3 | Governance + transparency shortcomings; privacy compliance not built-in early; “scale” without guardrails triggers rollback risk |
| entity["company","Commonwealth Bank of Australia","bank, australia"] | Banking | AI voice-bot for call centres with workforce changes | Redundancies reversed after “error”; workers reported increased call volumes after bot | entity["people","Julia Angrisano","finance sector union secretary"] citeturn10view4 | ABC: 45 roles cut then reversal; internal process review after bot introduced and workload spiked citeturn10view4 | Operating model failure (insufficient assessment); mismatch between claimed and realised demand deflection; change management/IR failure |
| entity["organization","Department of Employment and Workplace Relations","australian government department"] + Deloitte Australia | Government procurement / consulting | AI-assisted report production (citations/QA) | Report re-uploaded; partial refund; credibility damage | entity["people","Christopher Rudge","university of sydney academic"] citeturn11view0 | Guardian: A$440,000 report had errors; Deloitte used GenAI; department confirmed repayment of final instalment citeturn11view0turn11view1 | Governance/QA failure: uncontrolled hallucinated citations + review weakness; illustrates why risk controls gate production use |
| entity["company","The Good Guys","retail, australia"] | Retail | Facial recognition trial | Paused trial after privacy complaint referral | (No exec named in Reuters extract) | Reuters: “pause the trial… pending… clarification from the OAIC” citeturn4search26turn3search6 | Earlier but relevant context: privacy/regulatory uncertainty can halt rollout; risk not resolved upfront |
| entity["company","Telstra","telecommunications, australia"] (separate initiative) | Telco | Agentic AI self-healing networks | Demonstrated as proof-of-concept; not yet evidenced as broad production scale | entity["people","David Aders","telstra core networks executive"] citeturn13view0 | Telstra describes this as a “proof of concept” trialled to support future autonomy citeturn13view0 | High criticality systems require multi-vendor integration + assurance; autonomy likely gated by risk controls and validation burden |

## Conflicting evidence and alternative explanations

### “Stalled” may be rational, not incompetent

A regulated entity may choose to cap pilots because the marginal risk of consumer harm, privacy breach, or operational outage dominates the marginal productivity gain. This is not theoretical: Australian regulators explicitly warn that governance can lag adoption, and privacy determinations show deployment can be unlawful even when business intent is “safety” or “fraud reduction.” citeturn6view2turn16view0turn18view3turn18view1

### Survey statistics likely overstate “real” maturity

The strongest Australian maturity numbers are self-reported: “moved pilots into production,” “improved efficiency,” and even “using autonomous agents” are vulnerable to definitional drift and optimism bias. That concern is reinforced by separate Australian findings showing (i) widespread difficulty measuring ROI and (ii) broad integration difficulties—both structural maturity indicators. citeturn17view0turn6view3turn6view0

### Vendor/partner narratives can be selection-biased

Case studies that demonstrate scale tend to come from organisations already capable of modernising data and funding an operating model (telecoms, banks, large insurers). That selection bias is acknowledged in the RBA’s discussion of sample skew toward larger established firms with resources to dedicate to adoption. citeturn6view0

## Ranked determinants, research gaps, and practical first steps

### Ranked determinants for Australian firms moving from pilots to scaled production

Ranking below is evidence-weighted (Verified where possible; otherwise clearly marked as inference).

1) **Systems integration + trusted data access** (Highest weight). Integration difficulty is widespread (88%), and successful scales explicitly cite modernised data ecosystems and integrated knowledge bases/workflows. citeturn6view3turn6view4turn8view2

2) **Measurable workflow selection and KPI discipline** (High weight). Scaled examples are specific workflows with concrete metrics (time saved, review-time reduction); stalled examples show mismatch between expected and realised operational outcomes. citeturn6view4turn10view1turn10view4

3) **Governance that matches risk and autonomy** (High weight). Agent governance maturity is low (22% advanced), while regulator actions and warnings show governance gaps can force rollback or constrain deployment. citeturn17view0turn6view2turn18view3turn18view1

4) **Operating model: accountable business ownership + sustainment** (Moderate–high). Evidence that adoption is “piecemeal” and “employee-led” suggests missing ownership; scaled cases pair rollout with education/sandboxes/activators. citeturn6view0turn8view0turn10view0

5) **Workforce capability embedded into rollout** (Moderate). Training deficits are large (almost half no training; two-thirds without programs); scaled cases create structured enablement roles. citeturn6view3turn10view0

6) **Cost and talent constraints** (Moderate; interacts with #1–#4). Deloitte explicitly lists talent shortages and cost/data hurdles alongside governance gaps. citeturn6view1turn17view0

### Research gaps and what remains unknown

Evidence gaps that materially limit certainty:

- **Causality**: Australian evidence is strong on correlation (integration/governance deficits coincide with low scaling), but few Australian sources publish causal studies or controlled comparisons (Unknown). citeturn17view0turn6view3turn6view0  
- **Independent measurement of benefits**: Most operational uplift metrics (time reduction, “x% faster”) are first-party or trade-journalism reported; audited independent evaluations are rare (Unknown). citeturn6view4turn8view2turn10view0turn10view1  
- **Definition drift**: “Using agentic AI” is not operationally defined in public materials; “use” could be pilot-level or production-grade (Unknown). citeturn17view0  
- **Counterfactuals**: Little Australian evidence quantifies what would have happened without AI (e.g., isolating AI’s effect from process redesign) (Unknown).  
- **Negative results reporting**: Rollbacks (privacy enforcement; voice-bot backfire) surface via regulators and media, suggesting publication bias in positive vendor case studies (Inference). citeturn18view3turn10view4turn11view0

### Practical first steps for firms aiming to scale

These are practical implications derived from the evidence above (Inference, but directly responsive to observed blockers).

1) **Define a single workflow outcome and KPI** (not “adopt AI”). If you can’t define the KPI, you are already in the “93% can’t measure ROI” bucket. citeturn6view3turn6view4  
2) **Map the data path end-to-end before piloting**: which systems, which fields, what access controls, what update cadence, what lineage. Integration is a known failure point. citeturn6view3turn6view4  
3) **Put governance into the workflow design**: decision logs, intervention points, privacy notices, human oversight assignments. Australian privacy determinations show what happens when “deploy first, govern later.” citeturn18view1turn18view3turn16view0  
4) **Assign one accountable business owner** (not just IT) and require a sustainment plan (support, monitoring, training). The RBA’s “employee-led” pattern is a warning sign of missing ownership. citeturn6view0  
5) **Instrument benefits measurement early**: baseline, during pilot, post-rollout. Treat “efficiency improved” as a claim that must survive audit. citeturn17view0turn6view3

## Reference list

Deloitte Australia. (12 Feb 2026). Australian organisations lag global peers in realising AI’s transformational potential, reveals Deloitte survey. URL: `https://www.deloitte.com/au/en/about/press-room/australian-organisations-lag-global-peers-realising-ai-transformational-potential-120226.html` (Accessed 8 Mar 2026). citeturn14search1

Deloitte Australia. (2026). The State of AI in the Enterprise – 2026 AI report landing page (Australian perspective). URL: `https://www.deloitte.com/au/en/issues/generative-ai/state-of-ai-in-enterprise.html` (Accessed 8 Mar 2026). citeturn17view0

Reserve Bank of Australia. (Nov 2025). Technology Investment and AI: What Are Firms Telling Us? URL: `https://www.rba.gov.au/publications/bulletin/2025/nov/technology-investment-and-ai-what-are-firms-telling-us.html` (Accessed 8 Mar 2026). citeturn6view0

Governance Institute of Australia. (Apr 2025). AI Deployment and Governance Survey Report 2025. URL: `https://www.governanceinstitute.com.au/app/uploads/2025/04/AI-deployment-and-governance.pdf` (Accessed 8 Mar 2026). citeturn6view3

Australian Securities & Investments Commission. (29 Oct 2024). REP 798 Beware the gap: Governance arrangements in the face of AI innovation. URL: `https://download.asic.gov.au/media/mtllqjo0/rep-798-published-29-october-2024.pdf` (Accessed 8 Mar 2026). citeturn6view2

Australian Prudential Regulation Authority. (28 Oct 2025). Speech to Financial Services and ASX Sector Assurance Forum 2025 (AI governance remarks). URL: `https://www.apra.gov.au/news-and-publications/apra-member-suzanne-smith-speech-to-financial-services-and-asx-sector` (Accessed 8 Mar 2026). citeturn16view0

Office of the Australian Information Commissioner. (19 Nov 2024). Bunnings breached Australians’ privacy with facial recognition tool. URL: `https://www.oaic.gov.au/news/media-centre/bunnings-breached-australians-privacy-with-facial-recognition-tool` (Accessed 8 Mar 2026). citeturn18view3

Office of the Australian Information Commissioner. (18 Sep 2025). Kmart’s use of facial recognition to tackle refund fraud unlawful, Privacy Commissioner finds. URL: `https://www.oaic.gov.au/news/media-centre/18-kmarts-use-of-facial-recognition-to-tackle-refund-fraud-unlawful%2C-privacy-commissioner-finds` (Accessed 8 Mar 2026). citeturn18view0

Telstra. (7 Feb 2024). Telstra scales up AI adoption following promising pilots of generative AI solutions improving customer experience. URL: `https://www.telstra.com.au/aboutus/media/media-releases/telstra-scales-up-ai-adoption` (Accessed 8 Mar 2026). citeturn6view4

Westpac Banking Corporation. (5 Feb 2026). Westpac equips workforce with Microsoft AI (media release). URL: `https://www.westpac.com.au/about-westpac/media/media-releases/2026/5-february/` (Accessed 8 Mar 2026). citeturn8view0

Finextra. (11 Feb 2026). Westpac rolls out Microsoft Copilot to global workforce. URL: `https://www.finextra.com/newsarticle/47277/westpac-rolls-out-microsoft-copilot-to-global-workforce` (Accessed 8 Mar 2026). citeturn8view1

Commonwealth Bank of Australia. (Dec 2025; posted 3 Feb 2026). Our approach to adopting AI (PDF). URL: `https://www.commbank.com.au/content/dam/commbank-assets/about-us/docs/our-approach-to-adopting-ai-december-2025.pdf` (Accessed 8 Mar 2026). citeturn8view2

ABC News. (21 Aug 2025). Commonwealth Bank backtracks on AI job cuts, apologises for ‘error’ as call volumes rise. URL: `https://www.abc.net.au/news/2025-08-21/cba-backtracks-on-ai-job-cuts-as-chatbot-lifts-call-volumes/105679492` (Accessed 8 Mar 2026). citeturn10view4

ABC News. (25 Feb 2026). VIDEO: Commonwealth Bank prepares for the AI revolution (transcript). URL: `https://www.abc.net.au/news/2026-02-25/commonwealth-bank-prepares-for-the-ai-revolution/106388678` (Accessed 8 Mar 2026). citeturn19view0

iTnews. (5 Dec 2024). IAG treats generative AI as an “inclusive innovation”. URL: `https://www.itnews.com.au/news/iag-treats-generative-ai-as-an-inclusive-innovation-613649` (Accessed 8 Mar 2026). citeturn10view0

QBE Insurance Group. (31 Jul 2024). QBE scales Gen AI solutions across operations. URL: `https://www.qbe.com/newsroom/news/qbe-scales-gen-ai-solutions-across-operations` (Accessed 8 Mar 2026). citeturn10view1

Insurance Business Australia. (2 Aug 2024). QBE expands AI to boost underwriting efficiency. URL: `https://www.insurancebusinessmag.com/au/news/breaking-news/qbe-expands-ai-to-boost-underwriting-efficiency-499802.aspx` (Accessed 8 Mar 2026). citeturn12search3

InfraBuild. (20 Nov 2024). InfraBuild drives innovation (robotic bundle tagging at Sydney Rolling Mill). URL: `https://www.infrabuild.com/our-stories/infrabuild-drives-innovation/` (Accessed 8 Mar 2026). citeturn21search0

Australian Industry Group. (6 Feb 2026). DBrief Summer Series: starting small, scaling smart — AI lessons from two Australian icons. URL: `https://www.australianindustrygroup.com.au/news/podcasts/2026/dbrief/summer-series-starting-small-scaling-smart-ai-lessons-from-two-australian-icons/` (Accessed 8 Mar 2026). citeturn21search3

Inside Construction. (13 Dec 2024). InfraBuild boosts safety and efficiency through robotic innovation. URL: `https://www.insideconstruction.com.au/construction-technology/infrabuild-boosts-safety-and-efficiency-through-robotic-innovation/` (Accessed 8 Mar 2026). citeturn21search12

The Guardian. (6 Oct 2025). Deloitte to pay money back to Albanese government after using AI in $440,000 report. URL: `https://www.theguardian.com/australia-news/2025/oct/06/deloitte-to-pay-money-back-to-albanese-government-after-using-ai-in-440000-report` (Accessed 8 Mar 2026). citeturn11view0

Reuters. (28 Jun 2022). Australian appliances giant pauses facial recognition tech over privacy concern. URL: `https://www.reuters.com/technology/australian-appliances-giant-pauses-facial-recognition-tech-over-privacy-concern-2022-06-28/` (Accessed 8 Mar 2026). citeturn4search26