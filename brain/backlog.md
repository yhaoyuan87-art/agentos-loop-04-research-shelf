# Backlog

## Batch 1: Static MVP
HIGH: Create the static page shell using index.html, styles.css, and app.js with semantic regions for controls, reading list, detail panel, count summary, empty state, and README evidence. Verify the page opens without a build step and all primary regions are visible.
HIGH: Implement the seed reading dataset with realistic records across papers, book chapters, essays, and reports, including topic, status, reading time, priority, citation, why it matters, key question, notes, and next review action. Verify every record renders in list and detail views.
HIGH: Build combinable filters for topic, source type, status, and reading time bucket plus search over titles and notes. Verify multiple filters combine correctly, search is case-insensitive, and reset restores the complete shelf.
HIGH: Implement reading selection and detail rendering so selecting a row updates citation details, why it matters, key question, notes, and next review action. Verify selection works with pointer and keyboard access patterns.
HIGH: Style the interface as scholarly, text-dense, responsive, and accessible with visible focus states. Verify no controls overlap on mobile and keyboard focus is apparent across filters, reset, search, and reading selection.

## Batch 2: Prototype Hardening
MEDIUM: Add manual README review evidence describing browser checks for initial load, filtering, search, empty state, detail selection, reset behavior, responsive layout, and keyboard focus. Verify the README is specific enough for another reviewer to repeat.
MEDIUM: Add sorting or priority grouping if the initial dense list does not make priority scanning clear enough. Verify the highest-priority readings are obvious without decorative visual noise.
MEDIUM: Improve empty-state copy and detail-panel fallback states for cases where no reading matches filters. Verify users can recover through the reset control without confusion.

## Batch 3: Deferred Workflow Extensions
MEDIUM: Design JSON or CSV import/export once users confirm they need to move reading records between tools. Verify imported records map cleanly to the established v1 data model.
MEDIUM: Explore citation-manager integration such as Zotero or BibTeX/RIS after validating the static data shape. Verify imported citation metadata does not overwrite user-authored notes without review.
LOW: Add annotation persistence through localStorage or a file-backed workflow after the prototype proves repeated use. Verify persistence behavior is transparent and includes a way to clear or export user notes.
LOW: Evaluate optional AI summarization only after citation provenance and correction workflows are defined. Verify summaries are clearly labeled and never replace source citation or student-authored notes.