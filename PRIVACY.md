# Privacy policy for Brightspace D2L Helper

**Status:** Draft. Replace the publisher contact below and publish this policy at a public URL before submitting it to an extension store. Review it whenever the extension's data practices change.

**Publisher contact:** [Publisher name and privacy contact email or URL]

Brightspace D2L Helper helps authorized users search their SAIT Brightspace course classlists and open assignment and test editors. This policy describes how the current extension handles information when used with `https://learn.sait.ca`.

## Information the extension accesses

When you search for a student, the extension uses your signed-in Brightspace session to request your account identifier and username, your course enrollments, and the classlists of your current-term courses. Classlist responses can contain student information. The extension retains student display names and nine-digit Brightspace usernames, when available, together with course identifiers, names and codes, to search and display results. It also uses your account identifier to distinguish cached information belonging to different signed-in users.

When you open an Assignments or Tests list, the extension requests the course's assignments or tests and displays their names and links to their editors. Brightspace API responses may contain additional assignment or test information that the extension receives while processing the request. Search terms and the matching student and course details are displayed in the popup and temporarily stored to restore the most recent result.

The extension uses the browser's existing Brightspace session for authenticated requests. It does not ask you to enter your Brightspace password. Requests are made over HTTPS to SAIT Brightspace. Brightspace and its identity providers handle those requests under their own policies and may keep their own logs.

## Storage and retention

The extension stores the course and classlist data used for search in the browser's session storage on your device. It is eligible for reuse for five minutes; expired data is removed or replaced when a later search checks the cache. Search terms and results are kept separately for up to one minute for restoring the popup, and expired entries are removed when the popup checks them or its expiry timer runs. Expiry is not a promise of deletion at an exact instant while the extension is inactive.

Session storage is cleared when the browser exits or the extension is reloaded, disabled, updated, or removed. The **Refresh student list** button replaces the cached course and classlist data with fresh data for the current search. You can close the browser or reload or remove the extension to clear its session data. Closing the popup alone does not clear the cached list immediately.

## Sharing and diagnostics

The Testing panel can run diagnostics against Brightspace. Its report includes information such as request paths, response status, timing, browser version and the final origin; it excludes response bodies and profile and course fields. You may copy the report to your clipboard and decide whether to share it. Clipboard contents may be available to other software with clipboard access.

The extension code sends its Brightspace API requests to `learn.sait.ca` and does not include a separate developer-operated analytics or advertising endpoint. The extension does not sell student information. When you open a course, assignment or test link, your browser navigates to Brightspace, which processes that interaction under its own policies.

## Your choices and access

Use the extension only with a Brightspace account authorized to access the relevant courses and classlists. You can refresh cached lists, close the browser, or reload, disable or uninstall the extension. To view or correct student records, use the relevant Brightspace or SAIT procedures; the extension displays data supplied by Brightspace. Contact the publisher at the address above with questions about the extension's handling of data.

## Changes

The publisher may update this policy when the extension changes. The current policy will be available at the privacy policy URL in the extension's store listing.
