import assert from "node:assert/strict";
import { test } from "node:test";
import { barWidth, recentNewTabPages } from "./focusedNewTabData.ts";

const entry = (url) => ({ url, title: url, favicon: null, visits: 1, lastVisit: 1 });

test("new tab and command palette share a bounded responsive width", () => {
  assert.equal(barWidth(1440), 660);
  assert.equal(barWidth(500), 452);
  for (const width of [0, -20, 40, NaN, Infinity]) assert.equal(barWidth(width), 1);
});

test("recent sites retain history order and show one entry per host", () => {
  const history = [entry("https://example.com/new"), entry("https://example.com/old"), entry("https://example.org"), entry("https://example.net"), entry("https://example.edu")];
  assert.deepEqual(recentNewTabPages(history), [history[0], history[2], history[3]]);
});

test("recent sites exclude internal, malformed and credential-bearing addresses", () => {
  const safe = entry("https://example.com");
  assert.deepEqual(recentNewTabPages([entry("javascript:alert(1)"), entry("chrome://settings"), entry("file:///private"), entry("not a url"), entry("https://name:secret@example.com"), safe]), [safe]);
  assert.deepEqual(recentNewTabPages([safe], 0), []);
});
