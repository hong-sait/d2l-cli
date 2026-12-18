"use strict";
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!sender || sender.id !== chrome.runtime.id || !sender.url || !sender.url.endsWith("/popup.html") ||
      !message || message.type !== "D2L_M1_RUN_CONTENT") return;
  D2LM1.runContent(fetch).then(results => sendResponse({ ok: true, results }))
    .catch(() => sendResponse({ ok: false, error: "Unable to run content-script checks." }));
  return true;
});

const editorUrl = new URL(location.href);
if (/^\/d2l\/le\/activities\/edit\/[^/]+\/?$/.test(editorUrl.pathname) &&
    editorUrl.searchParams.get("cft") === "dropbox" && editorUrl.hash === "#d2l-helper-availability") {
  revealAssignmentAvailability(performance.now() + 15_000);
}

function revealAssignmentAvailability(deadline) {
  // The assignment editor renders these controls inside nested shadow roots.
  const components = ["d2l-activity-assignment-editor", "d2l-activity-editor",
    "d2l-activity-assignment-editor-secondary", "d2l-activity-assignment-availability-editor",
    "d2l-activity-accordion-collapse", "d2l-collapsible-panel"];
  let host = document;
  for (const component of components) {
    host = host?.shadowRoot?.querySelector(component) ?? host?.querySelector(component);
  }
  const button = host?.shadowRoot?.querySelector("button.d2l-collapsible-panel-opener[aria-expanded]");
  if (button?.getAttribute("aria-expanded") === "true") return;
  if (button?.getAttribute("aria-expanded") === "false" && !button.disabled) {
    // Allow the editor to finish applying its initial panel state before opening it.
    setTimeout(() => {
      if (button.isConnected && button.getAttribute("aria-expanded") === "false") button.click();
    }, 1000);
    return;
  }
  if (performance.now() < deadline) setTimeout(() => revealAssignmentAvailability(deadline), 100);
}
