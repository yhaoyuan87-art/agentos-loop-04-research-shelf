# Roadmap

## Now
Build the static prototype that proves the core reading-triage workflow. The now milestone includes index.html, styles.css, app.js, realistic seed readings, dense priority list, filter controls for topic/source type/status/reading time, search across titles and notes, selectable reading detail panel, reset control, empty state, responsive layout, visible keyboard focus, and README review evidence. Review gate: a reviewer can open the static page, complete scan-filter-search-inspect-reset without instructions, verify keyboard focus visibility, and confirm the seed data feels credible for a graduate research context.

## Next
After the static workflow is validated, add lightweight workflow features that still avoid accounts and server infrastructure. Candidate improvements include import/export of JSON or CSV, saved local annotations through localStorage or downloadable files, priority editing, richer status transitions, print-friendly reading packets, and domain-specific seed templates. Review gate: the team should confirm that users actually need to keep or move data out of the shelf before adding persistence. The interaction model should remain understandable when records become editable.

## Later
Longer-term work can explore citation-manager integration, BibTeX/RIS import, Zotero sync, PDF metadata extraction, annotation persistence across sessions, reading plans by deadline, and optional AI-assisted summarization if explicitly requested. These features require clearer data ownership, privacy, source attribution, and failure-mode decisions. Review gate: integration work should only begin after the static prototype demonstrates that the shelf’s record shape and triage workflow match graduate-student needs. AI or parsing features should require separate acceptance criteria around accuracy, provenance, and user correction.

## Milestone Principles
Each milestone should preserve the core product promise: help a student decide what to read, why it matters, and what to do next. V1 should not accumulate platform complexity. Next-stage work should add durable value only where the static prototype exposes real friction. Later integrations must not compromise trust by hiding citation details, inventing summaries, or making it unclear whether information came from the student, seed data, an imported source, or an automated process.