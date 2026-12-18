# Brightspace D2L Helper

Brightspace D2L Helper is a Chrome and Microsoft Edge extension for instructors using SAIT Brightspace at [learn.sait.ca](https://learn.sait.ca). It finds students in your current-term courses and provides links to course assignment and test editors.

## Features

- Search by first name, last name, or full name in either order. Exact name matches appear first, followed by similar names.
- See each matching student's ID, name, and course. A student in multiple courses appears once per course.
- Expand **Assignments** or **Tests** for a course to open an activity's editor in a new tab. These lists depend on your Brightspace permissions.
- Reuse cached course and student lists for five minutes. Select **Refresh student list** to fetch them again.
- Run read-only authentication checks from the **Testing** tab.

## Install from Chrome Web Store

https://chromewebstore.google.com/detail/brightspace-d2l-helper/lldlfdndlmhhenoeakckjbkbblpihbgg

## Install from source

You need Google Chrome or Microsoft Edge and a SAIT Brightspace account with access to the courses you want to search.

1. Download or clone this repository and check out the `extension-only` branch.
2. Open `chrome://extensions` in Chrome or `edge://extensions` in Edge.
3. Enable **Developer mode**, select **Load unpacked**, and choose the repository's `extension/` folder.
4. Sign in to [SAIT Brightspace](https://learn.sait.ca) and reload the Brightspace tab if it was open before you installed the extension.

After updating the source, reload the extension on the browser's extensions page and reload any open Brightspace tabs.

## Search for a student

1. With a signed-in SAIT Brightspace tab active, open **Brightspace D2L Helper** from the browser toolbar.
2. Enter a name, such as `John`, `John Doe`, or `Doe, John`, and select **Search**.
3. Select the course link to open the course, or expand **Assignments** or **Tests** to select an editor. In an assignment editor, use **Availability Dates & Conditions** and **Manage Special Access** to configure access for a student.

The extension searches your current-term course offerings. January–April is Winter, May–August is Spring, and September–December is Fall. Course and classlist visibility depend on your Brightspace account's permissions.

## Privacy and permissions

The extension accesses course and classlist information through your signed-in Brightspace session. It keeps course and student lists in browser session storage for reuse for five minutes and temporarily retains the last search result for popup restoration. Use **Refresh student list** to fetch current data. Closing the browser or reloading, disabling, or removing the extension clears its session storage.

The extension requests access to `learn.sait.ca` for Brightspace requests and page features, `activeTab` for active-tab interactions, and `storage` for the session cache. See the draft [privacy policy](PRIVACY.md) for details.

## Troubleshooting

- **Sign-in or access error:** Open a SAIT Brightspace tab, sign in, and run the search again. Check that your account can view the course and classlist.
- **Missing or outdated students:** Select **Refresh student list**. Searches cover only your current-term courses.
- **Editor link does not work:** Use the course's Assignments or Tests page link in the dropdown to open the activity from Brightspace. Editor links depend on Brightspace's interface and your permissions.
- **Extension does not respond:** Reload it from the browser's extensions page, then reload the Brightspace tab. The **Testing** tab offers read-only checks and a sanitized report for troubleshooting.

## Development

The extension source is in `extension/`. Run its existing tests with Node.js:

```sh
node --test extension/core.test.js
```

The [store privacy disclosures](docs/store-privacy-disclosures.md) and [privacy policy](PRIVACY.md) are drafts that need publisher contact details and a public policy URL before store submission.
