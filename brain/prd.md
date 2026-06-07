# PRD

## Problem
Graduate students often maintain reading priorities across papers, book chapters, essays, and reports using scattered notes, browser tabs, and citation tools that are optimized for storage rather than triage. The immediate problem is deciding what to read next, why it matters, and what action should follow after review. AgentOS Loop 04 Research Shelf will provide a static, client-only shelf that makes priority readings scannable, filterable, searchable, and inspectable without accounts, persistence, imports, or integrations.

## Target Users
The primary user is a graduate student managing an active research queue for coursework, thesis development, qualifying exams, or literature review work. They are comfortable reading dense academic metadata and need a focused interface that supports repeated scanning. Secondary users include advisors or peers reviewing a curated reading list, but v1 is optimized for one student using a local static prototype.

## Goals
V1 must present realistic seed reading records with title, citation, topic, source type, status, reading time, citation details, why it matters, key question, notes, next review action, and an explicit priority signal. Users must be able to scan a dense list, filter by topic, source type, status, and reading time bucket, search across titles and notes, inspect a selected reading in a detail panel, and reset filters. The interface should feel scholarly, restrained, text-dense, responsive, and accessible, with visible keyboard focus states and an empty state when filters return no matches.

## Non-goals
V1 will not include accounts, server code, persistence, PDF parsing, citation-manager integration, import/export, AI summarization, routing, analytics, or a framework build step. It will not attempt to become a full reference manager or annotation system. It will not save filter state across reloads, synchronize across devices, or parse bibliographic formats.

## User Stories
As a graduate student, I want to scan a priority list so I can quickly decide what deserves attention today. As a student preparing a literature review, I want filters for topic, source type, status, and reading time so I can narrow the shelf to the context I have time for. As a researcher revisiting notes, I want search to match titles and notes so I can find readings connected to a concept. As a reader, I want a detail panel with citation, why it matters, key question, notes, and next review action so I can act without opening another tool. As a keyboard user, I want visible focus states so I can navigate controls confidently.

## Acceptance Criteria
The prototype uses index.html, styles.css, and app.js unless the repository already establishes another static convention. It loads with no build step in a browser. At least twelve realistic seed readings span papers, chapters, essays, and reports. Filters are deterministic and combinable. Search covers titles and notes. Reset clears all filters and restores the full list. Selecting a reading updates the detail panel. The UI has a meaningful empty state. The layout remains usable on desktop and mobile. Focus states are clearly visible on all interactive controls. README review evidence documents manual checks for filtering, search, detail selection, reset, empty state, responsive behavior, and keyboard focus.

## Open Assumptions
The student discipline is unspecified, so seed data should use a plausible cross-disciplinary humanities and social-science research theme rather than a narrow STEM dataset. Priority is best represented explicitly because the confirmed workflow begins with scanning priority readings. Reading time should use practical buckets such as short, medium, and long rather than exact minute matching. Real citations should be plausible but do not need DOI-level accuracy in v1 unless the user later requests domain-specific bibliography fidelity.