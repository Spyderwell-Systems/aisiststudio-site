# Website review checklist

Use this checklist for every website update, including copy changes, conflict resolutions, dependency changes, and documentation updates. Use the same checklist for the monthly review of the live site and current main branch.

## Record the evidence

Record the review date, reviewer, repository commit SHA, changed paths, live or preview URL, tools and versions, and the scope actually inspected. Checks apply to the exact reviewed revision. Recheck affected results after another commit or conflict resolution.

Every row must have one result:
- **PASS** — performed successfully; link or describe the evidence.
- **FAIL** — performed and found a problem; describe the defect and next action.
- **NOT RUN** — not performed, blocked, or unavailable; state why and what is needed.
- **N/A** — demonstrably inapplicable to this change; provide a specific reason. Never use N/A because a tool is unavailable.

No blank results, assumed passes, or blanket “preview passed” claims. A successful deploy is evidence only of deployment. Syntax and behavior checks do not establish HTML validity or accessibility compliance. An accessibility-tree check does not establish a screen-reader speech test.

## Required review matrix

Group checks under the four independent gates. Record a separate outcome for each gate: PASS only if every applicable row passes; FAIL if any row fails; NOT RUN if incomplete and no failure; N/A only when every row is demonstrably inapplicable.

| Check | Required evidence | Result |
| --- | --- | --- |
| **Technical — scope and source** | Review diff; readable source; preserve intended copy, routes, brand and unrelated changes; no conflict markers or secrets. | NOT RUN |
| HTML validation | A named HTML validator and its output for affected pages; explain remaining errors or warnings. | NOT RUN |
| CSS and JavaScript validation | Named parser/linter or validator and console/behavior checks; identify limitations. | NOT RUN |
| Links and assets | Internal links and anchors, images, stylesheets, scripts and meaningful external destinations resolve as expected. | NOT RUN |
| Semantics and metadata | Landmarks, heading hierarchy, labels, alt text, titles, descriptions, canonical URLs, JSON-LD, robots and sitemap agree with the site. | NOT RUN |
| Interaction behavior | Primary paths, search, filters, empty states, reset and error handling work. | NOT RUN |
| Keyboard and focus | Tab order, visible focus, keyboard activation and absence of traps checked manually. | NOT RUN |
| Accessible state | Control names, roles, selected/pressed/expanded state and dynamic updates checked. | NOT RUN |
| Screen reader | Name the screen reader/browser and actions tested; verify spoken labels, state and changes. | NOT RUN |
| Automated accessibility | Name the scanner, revision, pages, rule scope and unresolved findings. Automated results alone do not establish WCAG compliance. | NOT RUN |
| Contrast and text | Measure relevant text/control contrast and check zoom, readability and focus indicators against the WCAG 2.2 AA target. | NOT RUN |
| Reduced motion | Check the reduced-motion preference against any animation and transitions; record N/A if no relevant motion exists. | NOT RUN |
| No JavaScript | Disable JavaScript and verify core content and navigation remain usable; interactive-only controls must fail understandably. | NOT RUN |
| Deployment and configuration | Verify preview revision, HTTP/TLS, redirects and relevant headers; inspect actual Netlify/DNS settings before changing them. Do not infer provider ownership from hosting. | NOT RUN |
| Performance | Check relevant load/interaction/layout-shift evidence; distinguish lab measurements from field data and record tools and scope. | NOT RUN |
| **Visual — page composition** | Render and inspect each affected route from header to footer; screenshot evidence at a recorded viewport, including interactive states. Check grid occupancy, alignment, consistent headings, spacing, line length, proportions, contrast and emphasis; compare peers. | NOT RUN |
| **Responsive — viewport matrix** | Render and inspect 1440, 1024, 768, 390 and 320 CSS px representative widths; record actual sizes/browser and screenshots. Check breakpoint transitions, reflow/zoom, touch targets, sticky navigation, anchors, clipping and overflow; distinguish emulation from real-device checks. | NOT RUN |
| **Information design — BLUF and structure** | Inspect visible reading order, purpose, key action, meaningful headings, concise labels, progressive disclosure, redundancy, link intent and factual accuracy; cite examples and check expanded states. | NOT RUN |

Add an evidence and follow-up column when completing the matrix. Keep a row for every check so omissions stay visible. For documentation-only changes, runtime rows may be N/A with a concrete explanation that no served page, style, script, asset, dependency or deployment configuration changed. An automated PR notification is not a substitute for completing the matrix.

## Release decision

- **Ready for approval:** applicable checks pass, justified N/A entries are recorded, and the exact revision and preview are identified.
- **Blocked:** an applicable check failed or was not run. Show the missing evidence or defect and the next action.
- An owner may explicitly accept a named exception for a specific revision. Record who accepted it, when, why, its risk and follow-up. Do not infer acceptance from approval of unrelated work.
- Keep readiness, approval, merge, deployment success and post-deploy verification as separate states.
- Never merge or deploy without explicit authorization.
- After an authorized release, verify the live revision and changed behavior, and retain a known rollback reference. Report only what was checked.

This is a documented review gate and a PR template. It does not configure branch protection or a mandatory automated GitHub status check.

## Monthly website review

Inspect the current live site and main branch, rather than only the last diff. Complete the matrix across the homepage, contact redirect and any newly published routes.

Also check:
- Current-status dates, project descriptions, claims and working links. Preserve valid historical dates; do not advance a date without a real review.
- Search Console verification/indexing status when accessible. Record inaccessible account data as NOT RUN, never verified by assumption.
- Open PRs, missing review evidence, unresolved exceptions, regressions and whether prior recommendations were completed.
- Deployment/DNS documentation and actual accessible settings. Keep credentials and environment-variable values out of reports.
- Meaningful changes in official AI/product documentation only where they affect public site claims or a concrete workflow. Do not turn the review into a generic news roundup.
- Relevant changes in Google's Modern Web Guidance and browser support; propose standards revisions with evidence, rather than adopting them blindly.
- Small, prioritized improvements tied to what the site actually contains.

Return the reviewed revision, matrix, findings ordered by severity, at most three next actions, and any proposed patch or PR. A review may recommend a patch but must not silently edit production, merge, publish, change DNS/settings, purchase tools or send external messages.

## Review report format

1. Scope, date, revision and URLs.
2. Full matrix with results, evidence and follow-up.
3. Findings and changes since the last review.
4. Release decision or monthly review conclusion.
5. Up to three next actions and any owner-approved exceptions.
