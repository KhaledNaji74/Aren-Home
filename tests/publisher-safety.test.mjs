import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const worker = await readFile(new URL("../worker.js", import.meta.url), "utf8");
const publisherStart = worker.indexOf("async function handlePublishSoftwareChangeProposal(db, env) {");
assert.notEqual(publisherStart, -1, "publisher function must exist");
const publisherEnd = worker.indexOf("\nasync function handleSoftwareChangeProposals", publisherStart);
assert.notEqual(publisherEnd, -1, "publisher function must have a clear end boundary");
const publisher = worker.slice(publisherStart, publisherEnd);


test("self-directed research offers a broader set of distinct empirical angles", () => {
  const plannerStart = worker.indexOf("async function handleSelfDirectedResearch(db) {");
  const plannerEnd = worker.indexOf("\nasync function handleAutonomousBrowsingCycle", plannerStart);
  assert.notEqual(plannerStart, -1, "self-directed research planner must exist");
  assert.notEqual(plannerEnd, -1, "self-directed research planner must have a clear end boundary");
  const planner = worker.slice(plannerStart, plannerEnd);
  assert.match(planner, /Trace whether the lesson's predicted outcomes persist over time/);
  assert.match(planner, /Compare outcomes across affected groups/);
  assert.match(planner, /Examine unintended consequences and trade-offs/);
  assert.match(planner, /Triangulate quantitative outcome studies with qualitative accounts/);
  assert.match(planner, /const previousAngles = priorQuestions\s*\.map\(row =>/);
  assert.doesNotMatch(planner, /const previousAngles = priorQuestions\s*\.slice\(-6\)/);
  assert.match(planner, /priorQuestions\.some\(row =>[\s\S]*normalize\(row\.question\)\.includes\(normalize\(angle\)\)/);
  assert.match(planner, /twelve research angles before exhaustion/);
});

test("publisher is disabled without its dedicated secret", () => {
  assert.match(publisher, /env\?\.AREN_GITHUB_TOKEN/);
  assert.match(publisher, /status: "blocked"/);
});

test("publisher only accepts the reviewed source revision", () => {
  assert.match(publisher, /proposal\.source_revision/);
  assert.match(publisher, /review_revision/);
  assert.match(publisher, /sourceRevision !== String\(proposal\.review_revision/);
  assert.match(publisher, /\^\[a-f0-9\]\{40\}\$/i);
});

test("publisher uses a fixed allowlist of target functions", () => {
  const allowlist = publisher.match(/const allowedFunctions = new Set\(\[([\s\S]*?)\]\);/);
  assert.ok(allowlist, "explicit target allowlist must exist");
  assert.equal((allowlist[1].match(/"handle[A-Za-z]+"/g) || []).length, 5);
});

test("publisher rejects dangerous generated-code patterns", () => {
  assert.match(publisher, /const forbidden = \/.*eval/);
  assert.match(publisher, /importScripts/);
  assert.ok(publisher.includes("process\\.env"), "process.env access must remain prohibited");
  assert.ok(publisher.includes("api[_-]?key"), "API-key pattern must remain prohibited");
});

test("publisher opens draft PRs and never merges or deploys", () => {
  assert.match(publisher, /draft: true/);
  assert.doesNotMatch(publisher, /\/pulls\/\$\{[^}]+\}\/merge/);
  assert.doesNotMatch(publisher, /wrangler deploy/);
});

test("publisher records failed attempts for audit", () => {
  assert.match(publisher, /SET status = 'failed', error = \?/);
  assert.match(publisher, /completed_at = CURRENT_TIMESTAMP/);
});

test("publisher is only invoked from the scheduled autonomous cycle", () => {
  const calls = worker.match(/await handlePublishSoftwareChangeProposal\(db, env\)/g) || [];
  assert.equal(calls.length, 1, "publisher must have exactly one call site");
  assert.match(worker, /result\.software_change_publication = await handlePublishSoftwareChangeProposal\(db, env\)/);
});

test("software review authenticates GitHub API reads when a token is available", () => {
  assert.match(worker, /githubHeaders\.authorization = "Bearer " \+ String\(env\.AREN_GITHUB_TOKEN\)\.trim\(\)/);
});

test("software review falls back to the public Atom commit feed after a GitHub API error", () => {
  assert.ok(worker.includes("https://github.com/KhaledNaji74/Aren-Home/commits/main.atom"));
  assert.ok(worker.includes("Atom feed did not contain a valid commit SHA"));
});


test("general web discovery prioritizes the current self-directed research question", () => {
  const discoveryStart = worker.indexOf("async function handleResearchDiscover(db, url) {");
  const discoveryEnd = worker.indexOf("\nasync function handleManualResearchRetry", discoveryStart);
  assert.notEqual(discoveryStart, -1, "research discovery function must exist");
  assert.notEqual(discoveryEnd, -1, "research discovery function must have a clear end boundary");
  const discovery = worker.slice(discoveryStart, discoveryEnd);
  assert.ok(
    discovery.includes("const bingTerms = [...new Set([searchTerm, ...uniqueSearchTerms])].slice(0, 3);"),
    "Bing should search the current research question before generic topic queries"
  );
});


test("claim verification uses the persisted cross-check result after an insert race", () => {
  const verificationStart = worker.indexOf("async function handleAutonomousClaimVerification(db, env) {");
  const verificationEnd = worker.indexOf("\nasync function handleResearchClaimVerifications", verificationStart);
  assert.notEqual(verificationStart, -1, "autonomous claim verifier must exist");
  assert.notEqual(verificationEnd, -1, "claim verifier must have a clear end boundary");
  const verifier = worker.slice(verificationStart, verificationEnd);
  assert.match(verifier, /if \(!inserted\.meta\?\.changes\) \{[\s\S]*SELECT assessment, confidence[\s\S]*WHERE claim_id = \? AND source_id = \?/);
  assert.match(verifier, /recordedAssessment = existing\.assessment/);
  assert.match(verifier, /if \(recordedAssessment === "corroborates"\)/);
  assert.match(verifier, /else if \(recordedAssessment === "contradicts"\)/);
  assert.doesNotMatch(verifier, /if \(assessment === "corroborates"\)[\s\S]{0,250}UPDATE research_claims/);
});


test("Aren answers self-improvement questions from actual project capabilities, not generic AI checklists", () => {
  const talkStart = worker.indexOf("async function handleTalk(request, env, db) {");
  const talkEnd = worker.indexOf("\nfunction talkPage()", talkStart);
  assert.notEqual(talkStart, -1, "talk handler must exist");
  assert.notEqual(talkEnd, -1, "talk handler must have a clear end boundary");
  const talk = worker.slice(talkStart, talkEnd);
  assert.match(talk, /When asked how you can improve[\s\S]*do not give generic AI-industry checklists/);
  assert.match(talk, /distinguish what Aren can do through existing scheduled processes from changes that require a code, infrastructure, or human action/);
  assert.match(talk, /Never imply that conversational feedback automatically retrains the model/);
  assert.match(talk, /observable result would show each improvement worked/);
});



test("academic research providers prioritize the current self-directed question", () => {
  const discoveryStart = worker.indexOf("async function handleResearchDiscover(db, url) {");
  const discoveryEnd = worker.indexOf("\nasync function handleManualResearchRetry", discoveryStart);
  assert.notEqual(discoveryStart, -1, "research discovery function must exist");
  assert.notEqual(discoveryEnd, -1, "research discovery function must have a clear end boundary");
  const discovery = worker.slice(discoveryStart, discoveryEnd);
  assert.ok(discovery.includes("const searchTerms = [searchTerm, ...topicSearchTerms[researchTopic]];"));
  assert.ok(discovery.includes("const uniqueSearchTerms = [...new Set(searchTerms)].slice(0, 7);"));
  assert.ok(discovery.includes("const crossrefQuery = searchTerm;"));
  assert.ok(discovery.includes("for (const openAlexSearchTerm of uniqueSearchTerms.slice(0, 3))"));
  assert.ok(discovery.includes("for (const term of uniqueSearchTerms.slice(0, 2))"));
});


test("broad web discovery cannot crowd scholarly providers out of the per-cycle source budget", () => {
  const discoveryStart = worker.indexOf("async function handleResearchDiscover(db, url) {");
  const discoveryEnd = worker.indexOf("\nasync function handleManualResearchRetry", discoveryStart);
  assert.notEqual(discoveryStart, -1, "research discovery function must exist");
  assert.notEqual(discoveryEnd, -1, "research discovery function must have a clear end boundary");
  const discovery = worker.slice(discoveryStart, discoveryEnd);
  assert.ok(discovery.includes("broad web sources are supplementary"));
  assert.ok(discovery.includes("webCandidates.slice(0, 1)"));
  assert.ok(discovery.includes("Google News is a fallback lead"));
  assert.ok(discovery.includes("candidates.slice(0, 1)"));
  assert.match(discovery, /const crossrefProvider =/);
  assert.match(discovery, /const semanticScholarProvider =/);
  assert.match(discovery, /const alternativeProvider =/);
});


test("HTTP and structured research discovery errors are recorded as failed attempts", () => {
  const discoveryStart = worker.indexOf("async function handleAutonomousResearchDiscovery(db) {");
  const discoveryEnd = worker.indexOf("\nasync function handleManualResearchRetry", discoveryStart);
  assert.notEqual(discoveryStart, -1, "autonomous discovery planner must exist");
  assert.notEqual(discoveryEnd, -1, "autonomous discovery planner must have a clear end boundary");
  const discovery = worker.slice(discoveryStart, discoveryEnd);
  assert.match(discovery, /const attemptFailed = !response\.ok[\s\S]*Boolean\(result\?\.error\)/);
  assert.match(discovery, /const attemptStatus = attemptFailed[\s\S]*"failed"/);
  assert.match(discovery, /http_status: response\.status/);
  assert.match(discovery, /attempt_status: attemptStatus/);
  assert.match(discovery, /attemptStatus,[\s\S]*JSON\.stringify\(recordedDetails\)/);
});


test("failed autonomous research attempts count toward the current strategy retry limit", () => {
  const discoveryStart = worker.indexOf("async function handleAutonomousResearchDiscovery(db) {");
  const discoveryEnd = worker.indexOf("\nasync function handleManualResearchRetry", discoveryStart);
  assert.notEqual(discoveryStart, -1, "autonomous discovery planner must exist");
  assert.notEqual(discoveryEnd, -1, "autonomous discovery planner must have a clear end boundary");
  const discovery = worker.slice(discoveryStart, discoveryEnd);
  assert.match(discovery, /strategy_version: "aren-multidisciplinary-v2",[\s\S]*error: String\(error\?\.message \|\| error\)/);
  assert.match(discovery, /COUNT\(DISTINCT CASE WHEN d\.details LIKE '%"strategy_version":"aren-multidisciplinary-v2"%' THEN d\.id END\) < 3/);
});

test("material research strategy upgrades grant existing questions a fresh retry budget", () => {
  const planningStart = worker.indexOf("async function handleAutonomousResearchDiscovery(db) {");
  const planningEnd = worker.indexOf("\nasync function handleManualResearchRetry", planningStart);
  assert.notEqual(planningStart, -1, "autonomous discovery planner must exist");
  assert.notEqual(planningEnd, -1, "autonomous discovery planner must have a clear end boundary");
  const planning = worker.slice(planningStart, planningEnd);
  assert.match(planning, /"strategy_version":"aren-multidisciplinary-v2"/);
  assert.match(planning, /strategy_version: "aren-multidisciplinary-v2"/);
  assert.match(planning, /END\) < 3/);
  assert.doesNotMatch(planning, /aren-multidisciplinary-v1/);
});


test("only independently corroborated research can become autonomous lesson evidence", () => {
  const start = worker.indexOf("async function handleAutonomousVerifiedEvidence(db) {");
  const end = worker.indexOf("\nasync function handleResearchClaimVerifications", start);
  assert.notEqual(start, -1, "autonomous verified-evidence promotion must exist");
  assert.notEqual(end, -1, "verified-evidence promotion must have a clear end boundary");
  const promotion = worker.slice(start, end);
  assert.match(promotion, /c\.status = 'verified'/);
  assert.match(promotion, /v\.assessment = 'corroborates'/);
  assert.match(promotion, /a\.assessment IN \('supports', 'challenges'\)/);
  assert.match(promotion, /v\.evidence_excerpt IS NOT NULL/);
  assert.match(promotion, /NOT EXISTS \([\s\S]*FROM research_evidence e[\s\S]*e\.claim_id = c\.id/);
  assert.match(promotion, /Primary source excerpt:/);
  assert.match(promotion, /Independent corroborating excerpt:/);
  assert.match(promotion, /relevance < 0\.30/);
  assert.match(promotion, /INSERT INTO research_evidence[\s\S]*WHERE NOT EXISTS/);
  assert.match(promotion, /UPDATE memories[\s\S]*evidence_count = \?, challenged_count = \?, maturity = \?/);
  assert.match(promotion, /principle_changed: false/);
});

test("both autonomous research cycles run verified-evidence promotion after claim verification", () => {
  const browsingStart = worker.indexOf("async function handleAutonomousBrowsingCycle");
  const browsingEnd = worker.indexOf("\nasync function handleAutonomousCycle", browsingStart);
  const fullStart = browsingEnd;
  const fullEnd = worker.indexOf("\nasync function handleDevelopment", fullStart);
  assert.notEqual(browsingStart, -1);
  assert.notEqual(browsingEnd, -1);
  assert.notEqual(fullEnd, -1);
  const browsing = worker.slice(browsingStart, browsingEnd);
  const full = worker.slice(fullStart, fullEnd);
  assert.match(browsing, /await handleAutonomousClaimVerification\(db, env\);[\s\S]*await handleAutonomousVerifiedEvidence\(db\)/);
  assert.match(browsing, /verified_research_evidence: verifiedEvidence/);
  assert.match(full, /await handleAutonomousClaimVerification\(db, env\);[\s\S]*await handleAutonomousVerifiedEvidence\(db\)/);
  assert.match(full, /verified_research_evidence: verifiedResearchEvidence/);
  assert.match(browsing, /lesson_evidence_requires_independent_corroboration: true/);
  assert.match(browsing, /principles_changed: false/);
});


test("on-demand talk research preserves unverified search candidates when publisher pages cannot be retrieved", () => {
  const start = worker.indexOf("async function handleOnDemandTalkResearch(db, env, message) {");
  const end = worker.indexOf("\nasync function handleTalk", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const research = worker.slice(start, end);
  assert.match(research, /search_candidates: \[\]/);
  assert.match(research, /search_candidates: candidates\.slice\(0, 2\)\.map/);
  assert.match(research, /status: "unverified_search_result"/);
  assert.match(research, /Search snippets are retained as preliminary, unverified leads/);
});

test("talk exposes preliminary candidates and instructs Aren to label them unverified", () => {
  const start = worker.indexOf("async function handleTalk(request, env, db) {");
  const end = worker.indexOf("\nfunction talkPage()", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const talk = worker.slice(start, end);
  assert.match(talk, /search_candidates: \(webResearch\.search_candidates \|\| \[\]\)\.map/);
  assert.match(talk, /preliminary, unverified snippets/);
  assert.match(talk, /cite the candidate URLs/);
});


test("latest on-demand research adds current-year freshness terms and rejects stale dated results", () => {
  const start = worker.indexOf("async function handleOnDemandTalkResearch(db, env, message) {");
  const end = worker.indexOf("\nasync function handleTalk", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const research = worker.slice(start, end);
  assert.ok(research.includes("const latestIntent ="));
  assert.ok(research.includes('latest " + currentYear + " official source publication date'));
  assert.ok(research.includes("const publishedAtIso ="));
  assert.ok(research.includes("ageDays > 548"));
  assert.ok(research.includes("official_domain: official"));
  assert.ok(research.includes("candidates.sort"));
  assert.ok(research.includes("publication_date_unknown"));
  const talkStart = worker.indexOf("async function handleTalk(request, env, db) {");
  const talkEnd = worker.indexOf("\nfunction talkPage()", talkStart);
  assert.notEqual(talkStart, -1);
  assert.notEqual(talkEnd, -1);
  const talk = worker.slice(talkStart, talkEnd);
  assert.ok(talk.includes("never call an answer the latest when candidate dates are missing or stale"));
});


test("on-demand web search rejects irrelevant login pages and retries with the user's exact question", () => {
  const start = worker.indexOf("async function handleOnDemandTalkResearch(db, env, message) {");
  const end = worker.indexOf("\nasync function handleTalk", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const research = worker.slice(start, end);
  assert.match(research, /searchQueryVariants/);
  assert.match(research, /isAccountHost/);
  assert.match(research, /looksLikeLogin/);
  assert.match(research, /rejected_irrelevant/);
  assert.match(research, /wordOverlap\(topicText, candidateText\)/);
  assert.ok(research.includes("candidates.length >= 4 && (!latestIntent || hasDatedOfficialCandidate)"));
  assert.match(research, /no relevant public results after the original query and one focused retry/);
});


test("latest on-demand search continues until a dated official candidate is found", () => {
  const start = worker.indexOf("async function handleOnDemandTalkResearch(db, env, message) {");
  const end = worker.indexOf("\nasync function handleTalk", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const research = worker.slice(start, end);
  assert.ok(research.includes("const hasDatedOfficialCandidate = candidates.some(candidate =>"));
  assert.ok(research.includes("candidate.authoritative_domain && candidate.published_at && !candidate.publication_date_unknown"));
  assert.ok(research.includes("candidates.length >= 4 && (!latestIntent || hasDatedOfficialCandidate)"));
  assert.ok(research.includes("for (const candidate of candidates.slice(0, maxPublisherRetrievalAttempts))"));
});

test("on-demand web research has an independent HTML search fallback", () => {
  const researchStart = worker.indexOf("async function handleOnDemandTalkResearch(db, env, message) {");
  const researchEnd = worker.indexOf("\nasync function handleTalk", researchStart);
  assert.notEqual(researchStart, -1, "on-demand research handler must exist");
  assert.notEqual(researchEnd, -1, "on-demand research handler must have a clear end boundary");
  const research = worker.slice(researchStart, researchEnd);
  assert.match(research, /DuckDuckGo HTML Search/);
  assert.match(research, /result__a/);
  assert.match(research, /searchQueryVariants/);
  assert.match(research, /validateResearchTarget\(link\)/);
  assert.match(research, /publication_date_unknown/);
});

test("on-demand web research diagnostics expose provider queries, rejected results and candidate dates", () => {
  assert.match(worker, /rejected_irrelevant: Number\(provider\.rejected_irrelevant \|\| 0\)/);
  assert.match(worker, /query: provider\.query \|\| null/);
  assert.match(worker, /published_at: candidate\.published_at \|\| null/);
  assert.match(worker, /Unverified search-result candidates/);
  assert.match(worker, /publication date unknown/);
  assert.match(worker, /irrelevant rejected:/);
});


test("on-demand web research recognizes natural-language latest-season requests", () => {
  const researchStart = worker.indexOf("async function handleOnDemandTalkResearch(db, env, message) {");
  const researchEnd = worker.indexOf("\nasync function handleTalk", researchStart);
  assert.notEqual(researchStart, -1, "on-demand research function must exist");
  assert.notEqual(researchEnd, -1, "on-demand research function must have a clear end boundary");
  const research = worker.slice(researchStart, researchEnd);
  assert.ok(research.includes("most recent(?:ly)?"));
  assert.match(research, /const currentYear = new Date\(\)\.getUTCFullYear\(\)/);
  assert.match(research, /originalQuestion \+ " " \+ currentYear \+ " official source"/);
});

 
test("latest web answers fail closed unless a recent dated official candidate page was retrieved", () => {
  const talkStart = worker.indexOf("async function handleTalk(request, env, db) {");
  const talkEnd = worker.indexOf("\nfunction talkPage()", talkStart);
  assert.notEqual(talkStart, -1);
  assert.notEqual(talkEnd, -1);
  const talk = worker.slice(talkStart, talkEnd);
  assert.ok(talk.includes("latestFactRequest"));
  assert.ok(talk.includes("candidate.official_domain"));
  assert.ok(talk.includes("candidate.published_at"));
  assert.ok(talk.includes("548 * 86400000"));
  assert.ok(talk.includes("(webResearch.sources || []).some(source => {"));
  assert.ok(talk.includes("source.official_domain"));
  assert.ok(talk.includes("source.published_at"));
  assert.ok(talk.includes("source.page_dates"));
  assert.ok(talk.includes("source.official_domain"));
  assert.ok(!talk.includes("source.url === candidate.url"));
  assert.ok(talk.includes("I can't verify the latest result from the sources retrieved in this search"));
  assert.ok(talk.includes("I won't substitute an older season or an undated search snippet"));
});

test("latest LaLiga searches include deterministic official league and federation queries", () => {
  const start = worker.indexOf("async function handleOnDemandTalkResearch(db, env, message) {");
  const end = worker.indexOf("\nasync function handleTalk", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const research = worker.slice(start, end);
  assert.match(research, /isLaLigaQuery/);
  assert.ok(research.includes("site:laliga.com LaLiga"));
  assert.ok(research.includes("site:rfef.es FC Barcelona LaLiga"));
  assert.match(research, /leagueOfficialMatch/);
  assert.ok(research.includes("candidate.authoritative_domain && candidate.published_at"));
});

test("on-demand research exposes the actual retrieved publisher URL and source metadata", () => {
  const researchStart = worker.indexOf("async function handleOnDemandTalkResearch(db, env, message) {");
  const researchEnd = worker.indexOf("\nasync function handleTalk(request, env, db) {", researchStart);
  assert.notEqual(researchStart, -1, "on-demand research handler must exist");
  assert.notEqual(researchEnd, -1, "on-demand research handler must have a clear end boundary");
  const research = worker.slice(researchStart, researchEnd);
  assert.match(research, /url: row\.source_url \|\| candidate\.url/);
  assert.match(research, /published_at: candidate\.published_at \|\| null/);
  assert.match(research, /publication_date_basis: saved\?\.publication_date_basis \|\| \(candidate\.published_at \? "search_result_metadata" : null\)/);
  assert.match(research, /verification_status: "unverified"/);
  assert.match(research, /official_domain: Boolean\(candidate\.official_domain\)/);
});

test("publisher page dates take precedence over search-result dates", () => {
  const helperStart = worker.indexOf("function extractPublisherPublicationDate(");
  const helperEnd = worker.indexOf("async function handleResearchUrl", helperStart);
  assert.notEqual(helperStart, -1, "publisher date extractor must exist");
  assert.notEqual(helperEnd, -1, "publisher date extractor must have a clear end boundary");
  const helper = worker.slice(helperStart, helperEnd);
  assert.ok(helper.includes("article:published_time"));
  assert.ok(helper.includes("datePublished"));
  assert.ok(helper.includes("publisher_page_metadata"));
  assert.ok(helper.includes("publisher_page_json_ld"));
  assert.ok(!helper.includes("dateModified"));
  const retrievalStart = worker.indexOf("async function handleResearchUrl(db, url) {");
  const retrievalEnd = worker.indexOf("async function findExistingResearchSource", retrievalStart);
  const retrieval = worker.slice(retrievalStart, retrievalEnd);
  assert.ok(retrieval.includes("extractPublisherPublicationDate(rawBody, target.toString())"));
  assert.ok(retrieval.includes("published_at: pagePublicationDate.published_at"));
});

test("talk diagnostics visibly show source URL, publication date, and verification limits", () => {
  const pageStart = worker.indexOf("function talkPage() {");
  const pageEnd = worker.indexOf("\nfunction homepage()", pageStart);
  assert.notEqual(pageStart, -1, "talk page must exist");
  assert.notEqual(pageEnd, -1, "talk page must have a clear end boundary");
  const page = worker.slice(pageStart, pageEnd);
  assert.match(page, /Source URL: /);
  assert.match(page, /publication date: /);
  assert.match(page, /search-result metadata; not independently confirmed/);
  assert.match(page, /verification status: /);
});


test("publisher retrieval continues through ranked backups until two pages are saved", () => {
  const start = worker.indexOf("async function handleOnDemandTalkResearch(db, env, message) {");
  const end = worker.indexOf("\nasync function handleTalk", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const research = worker.slice(start, end);
  assert.ok(research.includes("candidates.length >= 4 && (!latestIntent || hasDatedOfficialCandidate)"));
  assert.ok(research.includes("const maxPublisherRetrievalAttempts = 6"));
  assert.ok(research.includes("candidates.slice(0, maxPublisherRetrievalAttempts)"));
  assert.ok(research.includes("if (sources.length >= 2) break"));
  assert.ok(research.includes("Search-result snippets never count as sources"));
});



test("publisher page retrieval sends browser-compatible request headers", () => {
  const start = worker.indexOf("async function handleResearchUrl(db, url) {");
  const end = worker.indexOf("async function findExistingResearchSource", start);
  assert.notEqual(start, -1, "publisher retrieval handler must exist");
  assert.notEqual(end, -1, "publisher retrieval handler must have a clear end boundary");
  const retrieval = worker.slice(start, end);
  assert.ok(retrieval.includes('"user-agent": "Mozilla/5.0 (compatible; Aren-Home/1.0;'));
  assert.ok(retrieval.includes('"accept-language": "en-US,en;q=0.8"'));
});

test("on-demand diagnostics separate publisher HTTP status from handler status", () => {
  const start = worker.indexOf("async function handleOnDemandTalkResearch(db, env, message) {");
  const end = worker.length;
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const research = worker.slice(start, end);
  assert.ok(research.includes("attempt.http_status = saved?.http_status ?? savedResponse.status"));
  assert.ok(research.includes("attempt.handler_status = savedResponse.status"));
  assert.ok(worker.includes("handler_status: item.handler_status ?? null"));
});


test("latest LaLiga research directly attempts the canonical official Matchday 38 page", () => {
  const start = worker.indexOf("async function handleOnDemandTalkResearch(db, env, message) {");
  const end = worker.indexOf("\nasync function handleTalk", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const research = worker.slice(start, end);
  assert.ok(research.includes('https://www.laliga.com/en-ES/laliga-easports/results/'));
  assert.ok(research.includes('"/gameweek-38"'));
  assert.ok(research.includes('provider: "Aren official-source fallback"'));
  assert.ok(research.includes('candidates.unshift(...officialFallbacks)'));
  assert.ok(research.includes('if (latestIntent && isLaLigaQuery)'));
});

test("official event pages can satisfy freshness using dated event elements without mislabelling them as publication dates", () => {
  const helperStart = worker.indexOf("function extractPublisherPublicationDate(");
  const helperEnd = worker.indexOf("\nasync function handleResearchUrl", helperStart);
  assert.notEqual(helperStart, -1);
  assert.notEqual(helperEnd, -1);
  const helper = worker.slice(helperStart, helperEnd);
  assert.match(helper, /<time\b/);
  assert.match(helper, /page_dates: pageDates/);
  assert.match(helper, /page_dates_basis: pageDates\.length \? "publisher_page_event_dates"/);
  assert.ok(helper.includes("MON|TUE|WED|THU|FRI|SAT|SUN|LUN|MAR"));
  const datePatternStart = helper.lastIndexOf("source.matchAll(/");
  const datePatternEnd = helper.indexOf("/gi))", datePatternStart);
  assert.ok(datePatternStart >= 0 && datePatternEnd > datePatternStart);
  const datePattern = helper.slice(datePatternStart + "source.matchAll(/".length, datePatternEnd);
  assert.deepEqual("SUN 24.05.2026".match(new RegExp(datePattern, "gi")), ["SUN 24.05.2026"]);
  assert.ok(!helper.includes("dateModified"), "event dates must not be mislabelled as publication dates");

  const researchStart = worker.indexOf("async function handleOnDemandTalkResearch(db, env, message) {");
  const researchEnd = worker.indexOf("\nasync function handleTalk", researchStart);
  const research = worker.slice(researchStart, researchEnd);
  assert.match(research, /page_dates: saved\?\.page_dates \|\| \[\]/);
  assert.ok(research.includes(String.raw`laliga\.com|rfef\.es`));
  assert.match(research, /gameweek-38/);

  const talkStart = worker.indexOf("async function handleTalk(request, env, db) {");
  const talkEnd = worker.indexOf("\nfunction talkPage()", talkStart);
  const talk = worker.slice(talkStart, talkEnd);
  assert.match(talk, /source\.page_dates/);
  assert.match(talk, /freshnessDates\.some/);
  assert.match(talk, /source\.official_domain/);
});


test("publisher retrieval allows bounded large HTML pages while keeping other sources capped", () => {
  const start = worker.indexOf("async function handleResearchUrl(db, url) {");
  const end = worker.indexOf("async function findExistingResearchSource", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const retrieval = worker.slice(start, end);
  assert.ok(retrieval.includes(String.raw`const isHtmlDocument = /text\/html|application\/xhtml\+xml/i.test(contentType);`));
  assert.match(retrieval, /const maxBytes = isHtmlDocument \? 2000000 : 200000/);
  assert.match(retrieval, /content_length: declaredLength/);
  assert.match(retrieval, /bytes_read: totalBytes/);
  assert.match(retrieval, /max_bytes: maxBytes/);
  assert.match(retrieval, /slice\(0, 20000\)/);
});


test("LaLiga latest-season retrieval uses the official champion announcement and final matchday page", () => {
  const start = worker.indexOf("async function handleOnDemandTalkResearch(db, env, message) {");
  const end = worker.indexOf("\nasync function handleTalk", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const research = worker.slice(start, end);
  assert.match(research, /fc-barcelona-campeon-de-laliga-ea-sports-/);
  assert.match(research, /officialChampionUrl/);
  assert.match(research, /officialResultsUrl/);
  assert.match(research, /candidates\.unshift\(\.\.\.officialFallbacks\)/);
  assert.match(research, /supports_latest_laliga_champion: latestIntent && isLaLigaQuery && assessLaLigaChampionEvidence/);
});

test("LaLiga champion verification requires the retrieved page to name the club, title and season", () => {
  const start = worker.indexOf("function assessLaLigaChampionEvidence(");
  const end = worker.indexOf("\nasync function handleOnDemandTalkResearch", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const helper = worker.slice(start, end);
  assert.match(helper, /hasSeason/);
  assert.match(helper, /hasBarcelona/);
  assert.match(helper, /hasChampion/);
  assert.match(worker, /latestLaLigaFactRequest && !source\.supports_latest_laliga_champion/);
});

test("official LaLiga video pages expose their visible publisher date separately from fixture dates", () => {
  const start = worker.indexOf("function extractPublisherPublicationDate(");
  const end = worker.indexOf("\nasync function handleResearchUrl", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const helper = worker.slice(start, end);
  assert.match(helper, /publisher_page_visible_publication_date/);
  assert.match(helper, /laliga\.com/);
  assert.ok(helper.includes(String.raw`/\/videos\//`));
});


test("on-demand latest research recognizes reputable publishers across subject areas", () => {
  const helperStart = worker.indexOf("function isRecognizedResearchPublisher(hostname) {");
  const researchStart = worker.indexOf("async function handleOnDemandTalkResearch(db, env, message) {");
  assert.notEqual(helperStart, -1, "cross-topic publisher classifier must exist");
  assert.ok(helperStart < researchStart, "publisher classifier must be available to on-demand research");
  const helper = worker.slice(helperStart, researchStart);
  for (const domain of [
    "reuters.com", "apnews.com", "variety.com", "hollywoodreporter.com",
    "deadline.com", "theverge.com", "techcrunch.com", "nature.com"
  ]) assert.ok(helper.includes(domain), "missing trusted publisher domain: " + domain);
  assert.match(helper, /host\.endsWith\("\." \+ domain\)/);
});

test("latest released movies are treated as a freshness-sensitive research request", () => {
  const talkStart = worker.indexOf("async function handleTalk(request, env, db) {");
  const talkEnd = worker.indexOf("\nfunction talkPage()", talkStart);
  assert.notEqual(talkStart, -1);
  assert.notEqual(talkEnd, -1);
  const talk = worker.slice(talkStart, talkEnd);
  assert.match(talk, /newly released\|recently released/);
  assert.match(talk, /release\(\?:d\)\?\|movie\|movies\|film\|films/);
  assert.match(talk, /source\.authoritative_domain/);
});

test("on-demand latest-source selection ranks and records authoritative publishers", () => {
  const start = worker.indexOf("async function handleOnDemandTalkResearch(db, env, message) {");
  const end = worker.indexOf("\nasync function handleTalk(request, env, db) {", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const research = worker.slice(start, end);
  assert.match(research, /const authoritative = official \|\| isRecognizedResearchPublisher\(host\)/);
  assert.match(research, /a\.authoritative_domain !== b\.authoritative_domain/);
  assert.match(research, /candidate\.authoritative_domain && candidate\.published_at/);
  assert.match(research, /authoritative_domain: Boolean\(candidate\.authoritative_domain\)/);
});
