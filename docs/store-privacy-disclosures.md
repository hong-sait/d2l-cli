# Store privacy disclosures

These are draft answers for the current code on the `extension-only` branch. Confirm the final package and publisher details before submitting either store form.

## Single purpose

Help authorized SAIT Brightspace instructors find students in their current-term courses and open the corresponding assignment and test editors.

## User-facing disclosure

Brightspace D2L Helper uses your signed-in SAIT Brightspace session to search current-term course classlists. It accesses student names, student IDs and course details and temporarily caches the student lists on your device for faster searches. You can refresh the lists or clear session data by closing the browser or reloading, disabling or removing the extension. See the privacy policy for details.

## Data practices for store forms

- **Personal information:** Student display names and student IDs from Brightspace classlists; the signed-in user's account identifier and username. Course enrollments and search terms can also identify or relate to individuals.
- **Website content:** Course and classlist data and assignment and test metadata obtained from SAIT Brightspace. The browser sends authenticated requests using the existing Brightspace session.
- **Purpose:** Find students and their courses, show results, and provide links to activity editors.
- **Storage:** Browser session storage on the user's device. Course and classlist cache entries are eligible for reuse for five minutes and are removed or replaced on a later search after expiry. The most recent search query and results are cached for up to one minute for popup restoration, with removal when expiry is processed. Browser session storage is cleared on browser exit and extension reload, disable, update or removal.
- **Recipients:** SAIT Brightspace receives authenticated API requests. A user may choose to copy and share a diagnostic report. The code has no separate developer-operated analytics or advertising endpoint.
- **Privacy policy URL:** [Public HTTPS URL for the completed `PRIVACY.md`]
- **Privacy contact:** [Publisher name and contact email or URL]

Choose the store's data categories based on the current dashboard definitions and the final build. Do not certify statements about sales, transfers, limited use or organizational practices until the publisher has verified them. Store review may require an accessible test account or instructions for a restricted SAIT login.

## Permission justifications

- **`https://learn.sait.ca/*`:** Makes authenticated requests for the user's courses, classlists, assignments and tests, and runs the content script on Brightspace pages to support diagnostics and opening an assignment's availability panel.
- **`activeTab`:** Identifies and communicates with the active Brightspace tab when the user runs popup diagnostics; the popup also checks that the active tab is on the SAIT Brightspace origin before search.
- **`storage`:** Keeps the temporary course/classlist and last-search caches in browser session storage.

## Publication references

- [Chrome Web Store disclosure requirements](https://developer.chrome.com/docs/webstore/program-policies/disclosure-requirements/)
- [Chrome Web Store user data FAQ](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq)
- [Microsoft Edge extension publishing and privacy information](https://learn.microsoft.com/en-us/microsoft-edge/extensions-chromium/publish/publish-extension)
- [Microsoft Edge Add-ons developer policies](https://learn.microsoft.com/en-us/legal/microsoft-edge/extensions/developer-policies)
