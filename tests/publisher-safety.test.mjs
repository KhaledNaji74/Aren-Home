import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const worker = await readFile(new URL("../worker.js", import.meta.url), "utf8");
const publisherStart = worker.indexOf("async function handlePublishSoftwareChangeProposal(db, env) {");
assert.notEqual(publisherStart, -1, "publisher function must exist");
const publisherEnd = worker.indexOf("\nasync function handleSoftwareChangeProposals", publisherStart);
assert.notEqual(publisherEnd, -1, "publisher function must have a clear end boundary");
const publisher = worker.slice(publisherStart, publisherEnd);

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
  const reviewStart = worker.indexOf("async function handleAIDevelopmentReview(db, env) {");
  const reviewEnd = worker.indexOf("\nasync function handleAIDevelopmentReviews", reviewStart);
  const review = worker.slice(reviewStart, reviewEnd);
  assert.ok(review.includes('githubHeaders.authorization = "Bearer " + String(env?.AREN_GITHUB_TOKEN).trim()'));
});

test("software review falls back to the public Atom commit feed after a GitHub API error", () => {
  const reviewStart = worker.indexOf("async function handleAIDevelopmentReview(db, env) {");
  const reviewEnd = worker.indexOf("\nasync function handleAIDevelopmentReviews", reviewStart);
  const review = worker.slice(reviewStart, reviewEnd);
  assert.ok(review.includes("https://github.com/KhaledNaji74/Aren-Home/commits/main.atom"));
  assert.ok(review.includes("Atom feed did not contain a valid commit SHA"));
});
