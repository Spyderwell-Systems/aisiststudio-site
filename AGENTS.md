# Agent instructions — Spyderwell websites

Read docs/WEB-STANDARDS.md, docs/REVIEW-CHECKLIST.md and README.md before editing. Google's Modern Web Guidance is a reference, not permission to rewrite the site.

- Inspect existing structure and Netlify configuration before proposing changes; distinguish verified facts from assumptions.
- Preserve visual identity, routes, copy and functionality unless change is approved. Keep dependencies minimal.
- Write readable semantic HTML, maintainable CSS and accessible JavaScript. Do not minify checked-in source.
- Explain non-obvious changes in the PR and update relevant documentation.
- Do not commit secrets, tokens, personal data or credentials. Do not assume client-side hiding protects private content.
- For every update, including copy edits and conflict resolutions, complete all four independent gates (technical, visual, responsive, information design) in docs/REVIEW-CHECKLIST.md against the exact revision. Visually inspect the complete rendered page; a smoke test is not a visual review. Report PASS, FAIL, NOT RUN or justified N/A with evidence for every row. Do not infer standards compliance from a deploy preview, syntax check or functional test.
- Treat failed or unrun applicable checks as blocking readiness unless the owner explicitly accepts the named exceptions for that revision. Recheck affected results after new commits. Keep readiness, approval and deployment success separate.
- Use the same checklist for monthly live-site reviews and include stale content, Search Console access/status, open PRs, prior exceptions and relevant official guidance changes.
- Never merge to main, publish, schedule or deploy without explicit authorization.
