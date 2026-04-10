# Evidence audit of AI productivity gains in Australian corporations

**Date of research:** 8 Mar 2026 (Australia/Sydney)  
**Researcher:** GPT-5.2 Thinking  

## Executive conclusion

**Verified fact:** The strongest Australia-specific, quantified productivity evidence is concentrated in a small set of large corporates reporting *time/cycle-time reductions in defined workflows* (frontline service summarisation/knowledge retrieval; underwriting/claims correspondence review; store operations reporting consolidation). citeturn3view3turn8view0turn9view0turn6view1turn10view1

**Verified fact:** Even in these “best” cases, the evidence is overwhelmingly **self-reported** (company releases, annual reports, investor-day coverage) rather than independently audited impact evaluations. citeturn8view0turn9view0turn3view3turn6view1turn10view0

**Verified fact:** Australia’s broader evidence base is structurally weak because many organisations cannot measure ROI or integrate AI into legacy systems at scale (a “measurement and integration deficit”). citeturn16view0turn16view4turn16view1turn18view1

**Inference:** By sector, the “highest-confidence” productivity signals (strictly based on accessible, attributable Australian sources) are strongest in:
- **Retail operations** (store productivity tooling with hours saved) citeturn3view3  
- **Telecommunications contact-centre / frontline service** (reduced re-contact; staff time saved) citeturn8view0  
- **Insurance operations** (submission review and claims correspondence effort reductions) citeturn9view0turn10view1  
- **Banking internal knowledge retrieval** (faster frontline information access at scale) citeturn6view1  

**Verified fact:** Mining claims like “30% reduction in unplanned outages in WA” remain **unverified** to a named Australian organisation in Tier 1–2 sources; accessible matches are generic blogs/vendor material, not regulator-grade or market-disclosed evidence. citeturn14search5turn14search4turn14search1turn14search0

## Method and scoring

**Source hierarchy applied**
- **Tier 1:** regulator publications; central bank research; company annual reports / ASX disclosures / investor materials; peer‑reviewed studies. citeturn18view0turn4search0turn4search1turn3view3  
- **Tier 2:** quality journalism/trade press with named executives and specific metrics. citeturn10view0turn4search2  
- **Tier 3:** vendor case studies and vendor‑published customer stories (used only when clearly labelled). citeturn13view0turn11view1  

**Scoring rubric used (explicitly adversarial)**
- **Evidence quality (High / Medium / Low)**  
  High: annual report/market disclosure/regulator doc with quantified metric and definable scope.  
  Medium: company media release or reputable trade press quoting named execs + quantified metric.  
  Low: vendor/supplier case study; metrics not independently verifiable; forward-looking “anticipated” benefits. citeturn3view3turn8view0turn9view0turn11view1turn13view0  

- **Attribution strength (High / Medium / Low)**  
  High: baseline + methodology/control group or audited operational KPI linkage (rare in Australia public sources).  
  Medium: metric tightly tied to a single workflow, but measurement method not disclosed.  
  Low: multi-causal transformation claims; revenue claims without causal isolation; “anticipated” benefits. citeturn3view3turn9view0turn11view1turn13view0  

**Timeline of “best evidenced” productivity metrics (Australia-focused)**

```mermaid
timeline
  title Quantified AI productivity claims (Australia) in accessible Tier 1–2 sources
  2024-02-07 : Telstra publishes pilot metrics (90% saved time; 20% less follow-up contact)
  2024-07-31 : QBE reports 65% reduction in submission review time
  2024-08-28 : Woolworths annual report: Quick Assist saves avg 10 hours/week per store team
  2024-12-05 : IAG investor-day coverage: claims correspondence review effort reduced 60%
  2025-11-13 : RBA bulletin survey: adoption piecemeal; ROI returns mixed; 105 responses
  2026-02-12 : Deloitte: 61% report efficiency gains; only 28% moved >=40% pilots to production
```

(Items above are direct from the cited sources; *not* an exhaustive national timeline.) citeturn8view0turn9view0turn3view3turn10view0turn18view0turn17view0

## Findings table

The table below includes only Australian corporate operational examples (plus two “context” rows on measurement quality and adoption self-reporting, because they directly affect evidence reliability).

| Sector | Company | Use case | Claimed productivity gain | Exact metric | Source | Source type | Independent verification? | Evidence quality | Attribution strength | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| Retail | entity["company","Woolworths Group","australian retailer"] | Store performance “productivity tool” consolidating reports | Store-team time saved | Avg **10 hours/week** saved per store team; “up to **600 reports**” consolidated | `https://www.woolworthsgroup.com.au/content/dam/wwg/investors/reports/f24/f24/Woolworths%20Group%202024%20Annual%20Report.pdf` citeturn3view3turn3view0 | Annual report (Tier 1) | Partial (self-reported; but annual report) | High | Medium | Clear workflow; method not described |
| Telecommunications | entity["company","Telstra","australian telco"] | Frontline GenAI: customer-note summarisation + knowledge search | Time saved; fewer repeat contacts | **90%** of users saved time; **20%** less follow-up contact; pilot cohort **200** | `https://www.telstra.com.au/aboutus/media/media-releases/telstra-scales-up-ai-adoption` citeturn8view0turn8view2 | Company release (Tier 1-ish) | No (self-reported) | Medium | Medium | Still one of the rare AU cases with multiple KPIs |
| Insurance | entity["company","QBE Insurance Group","insurer, sydney, au"] | GenAI underwriting submission review | Cycle time reduction | **65%** reduction in time to review submissions | `https://www.qbe.com/newsroom/news/qbe-scales-gen-ai-solutions-across-operations` citeturn9view0turn9view1 | Company release (Tier 1-ish) | Partial (repeated by trade press) citeturn2search5 | Medium | Medium | Geography of first deployment is North America/Europe; still relevant to AU-listed corporate ops |
| Banking | entity["company","Commonwealth Bank of Australia","bank, sydney, au"] | Internal GenAI assistant for business bankers (“Compass AI”) | Faster knowledge retrieval; scale volume handled | **500,000+** questions answered; **>3x faster** than traditional methods (since Jul 2024) | `https://www.commbank.com.au/content/dam/commbank-assets/about-us/docs/our-approach-to-adopting-ai-december-2025.pdf` citeturn6view1 | Company report (Tier 1-ish) | No (self-reported) | Medium | Medium | Operationally plausible; no measurement method disclosed |
| Insurance | entity["company","Insurance Australia Group","insurer, sydney, au"] | GenAI for claims correspondence review effort + rollout enablement | Claims review effort reduced | **60%** reduction (claims); **150** “activators”; **100+** use cases; ~**500** active users | `https://www.itnews.com.au/news/iag-treats-generative-ai-as-an-inclusive-innovation-613649` citeturn10view0turn10view1 | Trade press (Tier 2) | No (exec-quoted, not audited) | Medium | Medium | Strong on rollout mechanics; weak on measurement method |
| Student accommodation | entity["company","Scape","student accommodation, australia"] | Agentic AI / CRM-service platform | Handling time reduced (support) | **25%** reduction in average handling times for support cases; **50%** anticipated reduction in support cases | `https://www.salesforce.com/au/customer-stories/scape/` citeturn11view1 | Vendor customer story (Tier 3) | No | Low | Low–Medium | “Anticipated” = forward-looking; vendor incentives |
| Cross-industry (survey) | entity["organization","Governance Institute of Australia","governance body, australia"] | ROI measurement & integration capabilities | Explains why evidence is scarce | **93%** can’t measure AI ROI; **88%** integration difficulty | `https://www.governanceinstitute.com.au/app/uploads/2025/04/AI-deployment-and-governance.pdf` citeturn16view0turn16view4 | Industry body survey (Tier 1) | N/A | High | N/A | Directly undermines credibility of many ROI claims |
| Cross-industry (survey) | entity["company","Deloitte","professional services firm"] | Adoption vs impact gap | Self-reported “efficiency gains” vs production maturity | **61%** report improved efficiency; **28%** moved ≥40% pilots to production | `https://www.deloitte.com/au/en/issues/generative-ai/state-of-ai-in-enterprise.html` citeturn17view0 | Consultant survey summary (Tier 2-ish) | N/A | Medium | Low | Not “genuine productivity” proof; shows claim inflation risk |

## Strongest available evidence cases

### entity["company","Woolworths Group","australian retailer"]

**Verified fact (productivity metric):** In its FY24 annual report, Woolworths describes “Quick Assist” rolled out to all Australian Supermarkets and states it is “saving each store team an average of 10 hours per week”, via consolidation “of up to 600 reports”. citeturn3view3turn3view5

**Quantitative claim packet**
- **Publisher:** Woolworths Group  
- **Publication date:** 28 Aug 2024 (reporting suite date from the document record) citeturn0search2turn3view0  
- **URL:** `https://www.woolworthsgroup.com.au/content/dam/wwg/investors/reports/f24/f24/Woolworths%20Group%202024%20Annual%20Report.pdf` citeturn3view0  
- **Access date:** 8 Mar 2026  
- **Direct excerpt:** “saving each store team an average of 10 hours per week.” citeturn3view3  
- **Direct excerpt (scope mechanism):** “consolidation of up to 600 reports…” citeturn3view3  

**Evidence quality:** **High** (annual report disclosure; quantified, workflow-specific). citeturn3view3  
**Attribution strength:** **Medium** (the “hours saved” method is not described; possible confounds include process redesign and reporting simplification unrelated to AI model performance). citeturn3view3  

**Adversarial note:** This is one of the rare Australian retail disclosures that translates “AI” into a quantifiable labour-time unit. What it does *not* prove: whether the 10 hours becomes more output, better availability, or simply displaced work. citeturn3view3turn18view1  

### entity["company","Telstra","australian telco"]

**Verified fact (productivity/contact KPI):** Telstra reports pilot trials where “90%” of employees “saved time and increased effectiveness”, with “20% less follow-up contact”, and states Ask Telstra was initially available to “200” frontline team members before rollout. citeturn8view0turn8view2  

**Quantitative claim packet**
- **Publisher:** Telstra  
- **Publication date:** 7 Feb 2024 citeturn8view0  
- **URL:** `https://www.telstra.com.au/aboutus/media/media-releases/telstra-scales-up-ai-adoption` citeturn8view0  
- **Access date:** 8 Mar 2026  
- **Direct excerpt:** “Trials during 2023 showed 90%… saved time… resulting in 20% less follow-up contact.” citeturn8view2turn8view3  
- **Direct excerpt (pilot size):** “Initially available to 200 Telstra frontline team members…” citeturn8view2  

**Evidence quality:** **Medium** (company release; multiple KPIs; explicit integration statement about data ecosystem modernisation). citeturn8view0  
**Attribution strength:** **Medium** (metrics are credible but self-reported; unknown measurement window, definitions of “follow-up contact”, and whether workload shifted elsewhere). citeturn8view0turn18view1  

**Adversarial note:** This is stronger than generic “time saved” claims because it also reports a behavioural outcome (re-contact reduction). It still lacks independent verification and measurement transparency. citeturn8view0  

### entity["company","QBE Insurance Group","insurer, sydney, au"]

**Verified fact (cycle time metric):** QBE states its Cyber Underwriting AI Assistant “delivered a 65% reduction in the time taken to review submissions”, and names entity["people","Matt Mansour","qbe technology executive"] as the quoted Group Executive. citeturn9view0turn9view1  

**Quantitative claim packet**
- **Publisher:** QBE Insurance Group  
- **Publication date:** 31 Jul 2024 citeturn9view0  
- **URL:** `https://www.qbe.com/newsroom/news/qbe-scales-gen-ai-solutions-across-operations` citeturn9view0  
- **Access date:** 8 Mar 2026  
- **Direct excerpt:** “delivered a 65% reduction in the time taken to review submissions…” citeturn9view0turn9view1  

**Evidence quality:** **Medium** (company statement, dates, workflow). citeturn9view0  
**Attribution strength:** **Medium–High** (tight linkage to a defined process: submission review; however no baseline definition or distributional info). citeturn9view0turn18view1  

**Adversarial note:** The disclosed metric relates to underwriters in North America/Europe first (per QBE’s own text), which is relevant to an Australian-listed insurer but weakens the claim as “Australia-specific productivity evidence”. citeturn9view0  

### entity["company","Commonwealth Bank of Australia","bank, sydney, au"]

**Verified fact (scale + speed metric):** CBA states that since rollout in July 2024, “over 500,000” business banker questions have been answered and inquiries were delivered “over three times faster than traditional methods”. citeturn6view1turn6view2  

**Quantitative claim packet**
- **Publisher:** Commonwealth Bank of Australia  
- **Publication date:** Not explicitly stated in the PDF; the document states it is “accurate as at 31 December 2025”. citeturn15view0  
- **URL:** `https://www.commbank.com.au/content/dam/commbank-assets/about-us/docs/our-approach-to-adopting-ai-december-2025.pdf` citeturn6view0  
- **Access date:** 8 Mar 2026  
- **Direct excerpt:** “over 500,000… answered… delivering inquiries… over three times faster than traditional methods.” citeturn6view1turn6view2  

**Evidence quality:** **Medium** (first-party report; quantified; runnable timeline). citeturn6view1  
**Attribution strength:** **Medium** (faster retrieval is consistent with GenAI search; still unclear whether this reduces end-to-end customer servicing time or shifts effort to exception-handling). citeturn6view1turn18view1  

### entity["company","Insurance Australia Group","insurer, sydney, au"]

**Verified fact (claims correspondence effort metric + rollout model):** iTnews reports IAG’s COO entity["people","Neil Morgan","iag chief operating officer"] stated claims correspondence review effort reduced “by 60 percent”, and that IAG trained “150 ‘activators’”, had “over 100 use cases… in experimentation or trial and production”, and “about 500 active users” for a claims concierge. citeturn10view0turn10view1  

**Quantitative claim packet**
- **Publisher:** iTnews  
- **Publication date:** 5 Dec 2024 citeturn10view0  
- **URL:** `https://www.itnews.com.au/news/iag-treats-generative-ai-as-an-inclusive-innovation-613649` citeturn10view0  
- **Access date:** 8 Mar 2026  
- **Direct excerpt:** “reducing claims review times by 60 percent…” citeturn10view1  
- **Direct excerpt:** “trained 150 ‘activators’…” citeturn10view2  
- **Direct excerpt:** “over 100 use cases… experimentation or trial and production.” citeturn10view0  
- **Direct excerpt:** “claims concierge… about 500 active users.” citeturn10view0  

**Evidence quality:** **Medium** (named exec; quantified; Tier 2 trade press). citeturn10view0  
**Attribution strength:** **Medium** (effort reduction plausibly attributable to embedded tools, but return translation to overall productivity/cost is not shown; transformation work confounds are acknowledged in the article). citeturn10view0turn18view1  

## Moderate, weak, and unverified cases

### entity["company","Scape","student accommodation, australia"]

**Verified fact (vendor-publicised metrics):** Salesforce’s AU customer story reports a “25% reduction in average handling times for support cases” and a “50% anticipated reduction in support cases with Agentforce”. citeturn11view1  
**Verified fact (vendor news story):** Salesforce’s AU newsroom story states Scape reports “85% improvement in response speeds”, quoting CEO entity["people","Anouk Darling","scape ceo"]. citeturn13view0turn13view3  

**Quantitative claim packet (vendor customer story)**
- **Publisher:** Salesforce  
- **Publication date:** Not clearly displayed on the customer story page (at least in accessible lines); treat as undated vendor marketing unless separately verified. citeturn11view1  
- **URL:** `https://www.salesforce.com/au/customer-stories/scape/` citeturn11view1  
- **Access date:** 8 Mar 2026  
- **Direct excerpt:** “reduce handling times by 25%” citeturn11view1  
- **Direct excerpt:** “50% anticipated reduction in support cases…” citeturn11view1  

**Quantitative claim packet (vendor newsroom + survey context)**
- **Publisher:** Salesforce (survey by entity["company","YouGov","market research firm"])  
- **Publication date:** 20 Jan 2026 citeturn13view0  
- **URL:** `https://www.salesforce.com/au/news/stories/personal-ai-use-knowledge-worker-survey-anz-2026/` citeturn13view0  
- **Access date:** 8 Mar 2026  
- **Direct excerpt:** “Scape reports 85% improvement in response speeds…” citeturn13view1  

**Evidence quality:** **Low** (supplier-published; strong incentive to present best-case outcomes). citeturn11view1turn13view0  
**Attribution strength:** **Low–Medium** (handling time is a plausible service KPI, but no method; “anticipated” is forecast, not measured). citeturn11view1  

### Mining predictive maintenance claims (WA “30% reduction in unplanned outages”)

**Verified fact:** The only Australia-referential matches readily found for “WA mining 30% reduction in unplanned outages” are generic blog/vendor style content without a named company, executive, or primary disclosure. citeturn14search5turn14search4  

**Quantitative claim packet (unacceptable quality for your standard)**
- **Publisher:** Enterprise Monkey (marketing/blog)  
- **Publication date:** 1 Jun 2025 citeturn14search5  
- **URL:** `https://enterprisemonkey.com.au/practical-ways-australian-professionals-deploy-ai-agents/` citeturn14search5  
- **Access date:** 8 Mar 2026  
- **Direct excerpt:** “A 30% reduction in unplanned equipment outages.” citeturn14search5  

**What *is* supportable (but not Australia-specific):** peer‑reviewed and vendor literature commonly cites ~20–30% downtime reductions for predictive maintenance models, but those are not attributable to a named Australian corporate deployment. citeturn14search0turn14search1  

**Status:** **Unverified as an Australian corporate outcome** (fails identification + provenance).  

### Negative or “productivity-adjacent” cautionary cases (governance and operational blowback)

These are not “productivity wins”, but they are critical for explaining why Australia’s evidence base is thin and why some deployments stall or reverse.

**Verified fact:** OAIC found facial recognition use in **63** Bunnings stores (2018–2021) breached privacy; separately, OAIC found Kmart’s use in **28** stores (2020–2022) unlawful. citeturn4search0turn4search1  
**Verified fact:** ABC reports entity["company","Commonwealth Bank of Australia","bank, sydney, au"] reversed an announced **45** job cuts after introducing an AI “voice-bot”, citing an “error”. citeturn4search2  

These episodes function as *deployment friction evidence*: regulators and operational reality can turn “pilot success” narratives into non-deployable systems, or force redesign and rollback. citeturn4search0turn4search2turn18view1  

## Cross-cutting analysis and final forensic judgement

### Where the strongest Australian evidence clusters

**Verified fact:** The RBA’s 2025 survey of its liaison firms (105 responses; guided interviews) reports AI adoption often “piecemeal” and “employee-led”, with ROI “mixed” and taking time; firms prioritise identifying “high-impact use cases to lift productivity and profitability”. citeturn18view0turn18view1  

**Inference (supported by the case table):** The few quantified “wins” are disproportionately:
- **Text-heavy, high-frequency workflows** (summarisation, document review, correspondence triage, internal knowledge retrieval). citeturn8view0turn9view0turn6view1turn10view1  
- **Operational layers with straightforward metrics** (minutes/hours saved, handling time, review time, follow-up contact). citeturn3view3turn8view2turn9view0turn11view1  

### Why evidence quality is often weak (and likely overstated)

**Verified fact:** Governance Institute survey respondents report **93%** inability to measure AI ROI and **88%** difficulty integrating AI with existing systems. citeturn16view0turn16view4  
**Verified fact:** Deloitte reports **61%** of Australian respondents say AI improves efficiency/productivity, yet only **28%** moved ≥40% of pilots into production—consistent with inflation of “benefit” claims versus scalable implementation proof. citeturn17view0turn17view1  

**Inference:** This combination predicts systematic bias:
- self-reported “efficiency improved” claims persist without ROI measurement capability; citeturn16view0turn17view0  
- vendor case studies selectively publish the best outcomes; citeturn13view0turn11view1  
- firms confuse pilot productivity with production productivity (pilot cohort effects; novelty effects; non-representative teams). citeturn17view0turn18view1  

### Sector ranking by evidence strength (Australia-specific, accessible)

**Verified fact + inference:** On accessible Tier 1–2 evidence, sector strength ranks roughly as:
1) **Retail store operations** (annual report hours saved with defined rollout) citeturn3view3  
2) **Telco frontline/call centre operations** (multi-KPI pilot results and rollout plan) citeturn8view0  
3) **Insurance underwriting/claims operations** (cycle-time/effort reductions, named executives) citeturn9view0turn10view0  
4) **Bank internal knowledge retrieval** (scale + speed metrics) citeturn6view1  
5) **Mining/industrial predictive maintenance** (Australia-specific quantified claims *not credibly attributable* in Tier 1–2 sources) citeturn14search5turn18view1  

### Final forensic judgement

**Facts (supported directly by sources)**
- There are a small number of Australian corporate disclosures reporting concrete productivity units (hours saved, review time reductions, faster retrieval). citeturn3view3turn8view0turn9view0turn6view1turn10view0  
- Australia has a documented “measurement and integration” problem that undermines ROI narratives. citeturn16view0turn18view1  
- High-profile “productivity adjacent” deployments can trigger regulatory/operational reversals, which plausibly suppress public reporting of outcomes. citeturn4search0turn4search1turn4search2  

**Inference (reasonable but not proven as causal in Australia public data)**
- The best-evidenced productivity gains occur where AI is embedded into narrow workflows with observable time/cycle metrics, rather than broad “transformation” programs. citeturn3view3turn8view0turn9view0turn18view1  

**Unknown (critical missing links)**
- Whether reported time savings translate into sustained output growth, margin improvement, or improved service outcomes (few disclosures measure end-to-end productivity, quality, rework, and downstream costs). citeturn16view0turn18view1  
- Whether Australian “agentic AI” claims (survey-level) correspond to production-grade autonomy or rebranded automation. citeturn17view0turn18view1  
- The identity and primary evidence for the “WA mining 30% unplanned outages reduction” claim (currently not attributable to a credible Australian primary source). citeturn14search5turn14search0  

## Reference list

entity["company","Woolworths Group","australian retailer"]. (28 Aug 2024). *Annual Report 2024* (PDF). `https://www.woolworthsgroup.com.au/content/dam/wwg/investors/reports/f24/f24/Woolworths%20Group%202024%20Annual%20Report.pdf` (Accessed 8 Mar 2026). citeturn0search2turn3view3  

entity["company","Telstra","australian telco"]. (7 Feb 2024). *Telstra scales up AI adoption following promising pilots of generative AI solutions improving customer experience* (media release). `https://www.telstra.com.au/aboutus/media/media-releases/telstra-scales-up-ai-adoption` (Accessed 8 Mar 2026). citeturn8view0  

entity["company","QBE Insurance Group","insurer, sydney, au"]. (31 Jul 2024). *QBE scales Gen AI solutions across operations* (newsroom article). `https://www.qbe.com/newsroom/news/qbe-scales-gen-ai-solutions-across-operations` (Accessed 8 Mar 2026). citeturn9view0  

entity["company","Commonwealth Bank of Australia","bank, sydney, au"]. (Accurate as at 31 Dec 2025; published online by Feb 2026). *Our Approach to Adopting AI – December 2025* (PDF). `https://www.commbank.com.au/content/dam/commbank-assets/about-us/docs/our-approach-to-adopting-ai-december-2025.pdf` (Accessed 8 Mar 2026). citeturn15view0turn6view1  

entity["organization","Governance Institute of Australia","governance body, australia"]. (2025; survey conducted Feb–Mar 2025). *2025 AI Deployment and Governance Survey Report* (PDF). `https://www.governanceinstitute.com.au/app/uploads/2025/04/AI-deployment-and-governance.pdf` (Accessed 8 Mar 2026). citeturn16view2turn16view0  

entity["organization","Reserve Bank of Australia","central bank, australia"]. (Nov 2025). Technology Investment and AI: What Are Firms Telling Us? `https://www.rba.gov.au/publications/bulletin/2025/nov/technology-investment-and-ai-what-are-firms-telling-us.html` (Accessed 8 Mar 2026). citeturn18view0turn18view1  

entity["company","Deloitte","professional services firm"]. (2026). The State of AI in the Enterprise – 2026 AI report (Australia page). `https://www.deloitte.com/au/en/issues/generative-ai/state-of-ai-in-enterprise.html` (Accessed 8 Mar 2026). citeturn17view0  

iTnews. (5 Dec 2024). IAG treats generative AI as an “inclusive innovation”. `https://www.itnews.com.au/news/iag-treats-generative-ai-as-an-inclusive-innovation-613649` (Accessed 8 Mar 2026). citeturn10view0  

entity["company","Salesforce","crm company"]. (20 Jan 2026). Personal AI Use Triggers Surge in Workplace Confidence Across Australia and New Zealand – Salesforce Research. `https://www.salesforce.com/au/news/stories/personal-ai-use-knowledge-worker-survey-anz-2026/` (Accessed 8 Mar 2026). citeturn13view0  

entity["company","Salesforce","crm company"]. (Undated page). Scape targets 2x growth with help from Agentforce (customer story). `https://www.salesforce.com/au/customer-stories/scape/` (Accessed 8 Mar 2026). citeturn11view1  

entity["organization","Office of the Australian Information Commissioner","privacy regulator, australia"]. (19 Nov 2024). Bunnings breached Australians’ privacy with facial recognition tool. `https://www.oaic.gov.au/news/media-centre/bunnings-breached-australians-privacy-with-facial-recognition-tool` (Accessed 8 Mar 2026). citeturn4search0  

entity["organization","Office of the Australian Information Commissioner","privacy regulator, australia"]. (18 Sep 2025). Kmart’s use of facial recognition to tackle refund fraud unlawful, Privacy Commissioner finds. `https://www.oaic.gov.au/news/media-centre/18-kmarts-use-of-facial-recognition-to-tackle-refund-fraud-unlawful%2C-privacy-commissioner-finds` (Accessed 8 Mar 2026). citeturn4search1  

ABC News. (20 Aug 2025). Commonwealth Bank backtracks on AI job cuts, apologises for “error” as chatbot lifts call volumes. `https://www.abc.net.au/news/2025-08-21/cba-backtracks-on-ai-job-cuts-as-chatbot-lifts-call-volumes/105679492` (Accessed 8 Mar 2026). citeturn4search2  

Enterprise Monkey. (1 Jun 2025). Practical ways Australian professionals deploy AI agents (WA mining claim). `https://enterprisemonkey.com.au/practical-ways-australian-professionals-deploy-ai-agents/` (Accessed 8 Mar 2026). citeturn14search5