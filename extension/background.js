"use strict";
importScripts("core.js");

const CLASSLIST_CACHE_KEY = "studentClasslistCache";
const CLASSLIST_CACHE_MS = 5 * 60 * 1000;
let searchQueue = Promise.resolve();

async function cachedStudentSearch(query, refresh) {
  const identity = await D2LM1.fetchWhoami(fetch);
  if (!identity.ok) {
    await chrome.storage.session.remove(CLASSLIST_CACHE_KEY);
    return identity;
  }
  const stored = await chrome.storage.session.get(CLASSLIST_CACHE_KEY);
  let cache = stored[CLASSLIST_CACHE_KEY];
  const now = Date.now();
  if (refresh || !cache || cache.identity !== identity.data.Identifier || cache.version !== D2LM1.SEARCH_VERSION ||
      !Number.isFinite(cache.expiresAt) || cache.expiresAt <= now || !cache.entries || typeof cache.entries !== "object") {
    cache = { identity: identity.data.Identifier, version: D2LM1.SEARCH_VERSION, expiresAt: now + CLASSLIST_CACHE_MS, entries: {} };
    await chrome.storage.session.remove(CLASSLIST_CACHE_KEY);
  }
  let reused = false;
  const readOperation = async (operation, params, fetchImpl) => {
    const key = operation === "courses.page" ? `courses:${params.bookmark}` : `students:${params.courseId}`;
    if (Object.hasOwn(cache.entries, key)) {
      reused = true;
      return cache.entries[key];
    }
    const result = await D2LM1.fetchReadOperation(operation, params, fetchImpl);
    if (result.ok) cache.entries[key] = result;
    return result;
  };
  const result = await D2LM1.searchStudents(query, fetch, new Date(now), readOperation);
  if (result.ok) {
    try { await chrome.storage.session.set({ [CLASSLIST_CACHE_KEY]: cache }); } catch (_) { /* Search still works if the cache is full. */ }
    result.data.cached = reused;
    result.data.cacheExpiresAt = cache.expiresAt;
  } else {
    await chrome.storage.session.remove(CLASSLIST_CACHE_KEY);
  }
  return result;
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!sender || sender.id !== chrome.runtime.id || !sender.url || !sender.url.endsWith("/popup.html") || !message) return;
  if (message.type === "D2L_M1_RUN_WORKER") {
    D2LM1.runWorker(fetch).then(result => sendResponse({ ok: true, result }))
      .catch(() => sendResponse({ ok: false, error: "Unable to run service-worker diagnostic." }));
    return true;
  }
  if (message.type === "D2L_STUDENT_SEARCH") {
    if (typeof message.query !== "string" || message.query.length > 128) {
      sendResponse({ ok: false, error: { message: "Enter a student name (up to 128 characters)." } });
      return;
    }
    const search = searchQueue.then(() => cachedStudentSearch(message.query, message.refresh === true));
    searchQueue = search.catch(() => {});
    search.then(sendResponse)
      .catch(() => sendResponse({ ok: false, error: { message: "Student search failed; check Brightspace access and retry." } }));
    return true;
  }
  if (message.type === "D2L_ASSIGNMENTS_LIST") {
    D2LM1.fetchReadOperation("assignments.list", { courseId: message.courseId }, fetch).then(sendResponse)
      .catch(() => sendResponse({ ok: false, error: { message: "Could not load assignments." } }));
    return true;
  }
  if (message.type === "D2L_TESTS_LIST") {
    D2LM1.fetchReadOperation("tests.list", { courseId: message.courseId }, fetch).then(sendResponse)
      .catch(() => sendResponse({ ok: false, error: { message: "Could not load tests." } }));
    return true;
  }
});
