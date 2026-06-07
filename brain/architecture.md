# Architecture

## Overview
AgentOS Loop 04 Research Shelf should be a plain static web prototype implemented with index.html, styles.css, and app.js. The architecture should keep product behavior transparent: HTML provides semantic structure, CSS provides responsive scholarly layout and visible interaction states, and JavaScript owns seed data, filter state, search matching, list rendering, detail rendering, empty-state rendering, and reset behavior. No framework, package manager, bundler, API server, database, localStorage, or external service is needed for v1.

## Stack Recommendation
Use standards-based HTML, CSS, and vanilla JavaScript. The page should run by opening index.html directly or through a simple static server. CSS should use responsive grid or flex layouts with restrained typography, dense metadata rows, readable spacing, and high-contrast focus outlines. JavaScript should use a single in-memory array of reading records and small pure functions for filtering, searching, sorting, and rendering. This keeps the MVP easy to audit and aligns with the confirmed static-only scope.

## Data Model
A reading record should include id, title, citation, citationDetails, topic, sourceType, status, readingTimeMinutes, readingTimeBucket, priority, whyItMatters, keyQuestion, notes, and nextReviewAction. Topic, sourceType, status, readingTimeBucket, and priority should use controlled values so filters are stable. The seed set should cover papers, book chapters, essays, and reports with varied statuses such as unread, in progress, skimmed, and reviewed. Notes should include enough concrete language for search testing, not generic lorem ipsum.

## Execution Flow
On page load, app.js initializes filter state, derives available filter options from the seed readings, renders controls, renders the priority list, and selects the highest-priority reading by default. When a user changes a filter or enters a search query, the app recomputes matching readings from the full seed array, updates the list count, shows matching rows or the empty state, and preserves the selected reading if still visible. If the selected reading is filtered out, the first matching reading becomes selected; if there are no matches, the detail panel should show a neutral empty detail message. Clicking or keyboard-activating a reading row updates the selected id and re-renders the detail panel. Reset clears search and filters, restores the full list, and selects the top item.

## Integrations
V1 has no integrations. Future integrations may include CSV or JSON import/export, BibTeX/RIS parsing, Zotero or citation-manager sync, PDF metadata extraction, and persistent annotations. These should remain outside the v1 boundary so the prototype can prove whether the scanning and review workflow is useful before adding storage and interoperability complexity.

## Boundaries
The client controls all behavior and data in memory. There is no authentication, authorization, backend validation, persistence layer, file system access, or network dependency. The app should not pretend to save notes or connect to citation tools. The README should make the static limitations explicit so reviewers understand that the prototype is intended to validate interaction model, information architecture, density, and accessibility basics.

## Risks
The main product risk is credibility of the seed academic data. Weak or fake-looking readings would make the tool feel decorative rather than useful. Another risk is density becoming cramped, especially on mobile, so the design must balance compact metadata with line length, spacing, and readable hierarchy. Technical risks are low, but the filtering logic must avoid hidden state bugs where search, filters, reset, and selection disagree. Accessibility risk centers on custom clickable rows; they must be keyboard reachable or implemented with semantic buttons.