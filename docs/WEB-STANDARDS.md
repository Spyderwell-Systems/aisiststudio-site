# Spyderwell Web Standards v1.1 (Draft)

Status: proposed; four-gate revision 2026-12-24; review before merge. Applies to Spyderwell web properties, not necessarily automation repositories.

## Principles
- Prefer progressive enhancement, semantic HTML, native browser capabilities and minimal dependencies. Do not introduce a framework without a documented need.
- Use Google's Modern Web Guidance as a living reference: https://github.com/GoogleChrome/modern-web-guidance . Validate advice against current browser support and project requirements; do not treat generated guidance as a substitute for tests.
- Keep source human-readable: two-space indentation for HTML/CSS/JS, consistent formatting, meaningful names, and one concern per module. Avoid minifying source files in Git.
- Prefer lines of approximately 100 characters in HTML/CSS/JS for readability, not as a hard validation limit. Longer lines are acceptable where splitting would impair clarity or alter meaning (for example URLs, SVG path data and encoded assets). Review the reason for exceptional lines rather than imposing an arbitrary character-count gate. Production minification is optional at deployment; do not introduce a build dependency solely for minification without a demonstrated need. Owner approved this convention on December 12, 2026.
- Prefer semantic landmarks, one meaningful h1 per page, hierarchical headings, explicit labels, descriptive link text and native buttons for actions. Test keyboard and screen reader behavior.
- Target WCAG 2.2 AA; provide visible focus, sufficient contrast, reduced-motion handling and accessible state for interactive controls.
- Use CSS custom properties for design tokens, mobile-friendly layouts and external stylesheets by default. Preserve distinct visual identities for each site. Avoid growing override chains; explain exceptions.
- Prefer vanilla JS for simple static sites. Avoid inline scripts for substantial behavior. Never expose credentials or private data in public assets.
- Maintain per-page title, description, canonical URL and relevant structured data; verify JSON-LD and keep sitemap/robots consistent with actual published pages.
- Optimize images/fonts and test Core Web Vitals: LCP <=2.5s, INP <=200ms, CLS <=0.1 at p75 where field data exists. Do not claim a score without measurement.
- Document actual Netlify settings, domain/DNS ownership, build/publish directory, environment variables by name only, and rollback process; do not infer settings from repository files.

## Four independent verification gates

Complete [REVIEW-CHECKLIST.md](REVIEW-CHECKLIST.md) against the exact revision before release and in monthly reviews. All four gates require separate evidence; a successful deploy, syntax check, screenshot or absence of overflow cannot substitute for another gate.

1. **Technical** — readable source, HTML/CSS/JS validation, links/assets, semantics and metadata, functionality, keyboard/focus, accessibility (manual and automated), contrast, reduced motion, no-JS, performance and preview configuration.
2. **Visual** — inspect rendered screenshots of every affected route from header to footer, including expanded/collapsed states. Review grid occupancy, orphaned cards, shared alignment, type hierarchy, line lengths, spacing, contrast, proportions and actionable targets. Compare like components and preserve intentional brand differences. Record viewport, browser, screenshot/section evidence and defects; DOM inspection alone is insufficient.
3. **Responsive** — inspect representative wide desktop (1440px), laptop (1024px), tablet (768px), and narrow mobile (390px and 320px) layouts; test breakpoint transitions, long text, zoom/reflow, touch targets, sticky navigation and anchor visibility. Use actual rendered widths, record browser/device or emulation and capture evidence. Test relevant mobile Safari where available; emulation is not a real-device test.
4. **Information design** — identify audience and primary action; BLUF (bottom line up front), meaningful headings, progressive disclosure, clear navigation, scanning order, concise copy, and elimination of redundant labels or filler. Ensure action labels match destinations and deeper content remains accessible. Verify facts and dates; do not invent claims.

Record PASS, FAIL, NOT RUN or justified N/A for every checklist row. Applicable failures or unrun checks block readiness unless the owner explicitly accepts named exceptions for that revision. Keep readiness, approval, merge, deployment and live verification separate.

## Commenting and learning
Comments should explain intent, non-obvious tradeoffs and browser constraints, not restate syntax. Record architectural decisions in docs/DECISIONS.md. Include concise educational notes where they clarify HTML/CSS/JS choices.

## Change policy
Keep existing site behavior and brand unless explicitly approved. Prefer small reversible PRs. Review this standard quarterly and when browser/platform guidance materially changes.
