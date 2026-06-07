const readings = [
  {
    id: "politics-poetics-infrastructure",
    title: "The Politics and Poetics of Infrastructure",
    citation: "Larkin, B. (2013). Annual Review of Anthropology, 42, 327-343.",
    citationDetails: "Peer-reviewed review article synthesizing anthropological work on roads, electricity, media systems, and the symbolic force of technical networks.",
    topic: "Infrastructure studies",
    sourceType: "Paper",
    status: "Unread",
    readingTimeMinutes: 55,
    readingTimeBucket: "Medium",
    priority: "High",
    whyItMatters: "Gives the literature review a disciplined way to treat infrastructure as technical form, political promise, and everyday experience at the same time.",
    keyQuestion: "How do infrastructures become public objects through failure, spectacle, or uneven access?",
    notes: "Strong anchor for maintenance, breakdown, publics, and state visibility. Compare the treatment of material systems with Star and Ruhleder before drafting the theory memo.",
    nextReviewAction: "Read the introduction and conclusion first, then extract three infrastructure concepts with page references."
  },
  {
    id: "seeing-like-state",
    title: "Seeing Like a State: How Certain Schemes to Improve the Human Condition Have Failed",
    citation: "Scott, J. C. (1998). Yale University Press, chapters 1-2.",
    citationDetails: "Book chapter selection on legibility, high-modernist planning, cadastral maps, standardization, and administrative simplification.",
    topic: "State knowledge",
    sourceType: "Book chapter",
    status: "In progress",
    readingTimeMinutes: 90,
    readingTimeBucket: "Long",
    priority: "High",
    whyItMatters: "Provides the core vocabulary for legibility and simplification across several planned thesis chapters.",
    keyQuestion: "Where does administrative legibility help coordination, and where does it erase local knowledge?",
    notes: "Need examples that do not overstate the state as a single actor. Strong bridge to metrics, audit cultures, and platform moderation.",
    nextReviewAction: "Finish chapter 2 and add one paragraph distinguishing legibility from surveillance."
  },
  {
    id: "situated-knowledges",
    title: "Situated Knowledges: The Science Question in Feminism and the Privilege of Partial Perspective",
    citation: "Haraway, D. (1988). Feminist Studies, 14(3), 575-599.",
    citationDetails: "Foundational essay on partial perspective, objectivity, feminist epistemology, and accountable knowledge claims.",
    topic: "Knowledge politics",
    sourceType: "Essay",
    status: "Reviewed",
    readingTimeMinutes: 45,
    readingTimeBucket: "Short",
    priority: "Medium",
    whyItMatters: "Keeps the methodology section from treating researcher position as a footnote.",
    keyQuestion: "How can partial perspective become a methodological strength rather than a disclaimer?",
    notes: "Already cited in methods draft. Revisit for language on accountable positioning and against the view from nowhere.",
    nextReviewAction: "Pull two phrases into the methodology matrix and mark citation page numbers."
  },
  {
    id: "tyranny-transparency",
    title: "The Tyranny of Transparency",
    citation: "Strathern, M. (2000). British Educational Research Journal, 26(3), 309-321.",
    citationDetails: "Essay-length article on audit regimes, accountability language, performance indicators, and institutional self-description.",
    topic: "Evaluation regimes",
    sourceType: "Essay",
    status: "Skimmed",
    readingTimeMinutes: 40,
    readingTimeBucket: "Short",
    priority: "High",
    whyItMatters: "Directly supports the qualifying exam theme on how metrics reshape professional judgment.",
    keyQuestion: "When does evaluation become an object that changes the practice it measures?",
    notes: "Promising for the chapter on university dashboards. Search terms: metrics, accountability, audit, reflexivity.",
    nextReviewAction: "Return to marked sections and build a two-column comparison with Scott."
  },
  {
    id: "platform-society",
    title: "The Platform Society: Public Values in a Connective World",
    citation: "van Dijck, J., Poell, T., & de Waal, M. (2018). Oxford University Press, chapter 1.",
    citationDetails: "Book chapter introducing platform mechanisms, public values, datafication, commodification, selection, and institutional reorganization.",
    topic: "Platform governance",
    sourceType: "Book chapter",
    status: "Unread",
    readingTimeMinutes: 75,
    readingTimeBucket: "Long",
    priority: "High",
    whyItMatters: "Connects infrastructure theory to contemporary platform governance without treating platforms as merely technical tools.",
    keyQuestion: "Which mechanisms make platforms infrastructural in education, health, and civic life?",
    notes: "Use for synthesis across publics, datafication, and institutional dependence. May help refine the literature review map.",
    nextReviewAction: "Read with attention to governance mechanisms and capture examples in the platform notes file."
  },
  {
    id: "data-feminism",
    title: "Data Feminism",
    citation: "D'Ignazio, C., & Klein, L. F. (2020). MIT Press, chapter 1.",
    citationDetails: "Book chapter selection on power, classification, visualization, and situated approaches to data practice.",
    topic: "Knowledge politics",
    sourceType: "Book chapter",
    status: "In progress",
    readingTimeMinutes: 65,
    readingTimeBucket: "Medium",
    priority: "Medium",
    whyItMatters: "Offers practical language for ethical data work and classroom-facing examples.",
    keyQuestion: "How can data critique stay connected to design decisions and not remain abstract?",
    notes: "Good teaching examples. Link to situated knowledges and the critique of neutral dashboards.",
    nextReviewAction: "Extract the seven principles and tag the ones relevant to visual evidence."
  },
  {
    id: "steps-ecology-infrastructure",
    title: "Steps Toward an Ecology of Infrastructure: Design and Access for Large Information Spaces",
    citation: "Star, S. L., & Ruhleder, K. (1996). Information Systems Research, 7(1), 111-134.",
    citationDetails: "Peer-reviewed paper developing relational properties of infrastructure through an ethnographic case of distributed information systems.",
    topic: "Infrastructure studies",
    sourceType: "Paper",
    status: "Unread",
    readingTimeMinutes: 70,
    readingTimeBucket: "Medium",
    priority: "Medium",
    whyItMatters: "Supplies a precise infrastructure vocabulary that can keep the project from using infrastructure as a loose metaphor.",
    keyQuestion: "Which properties of infrastructure become most visible in the shelf's cases: embeddedness, reach, learned membership, or breakdown?",
    notes: "Pair with Larkin on visibility and with platform governance readings on scale. Especially useful for search terms: infrastructure, access, standards, embeddedness.",
    nextReviewAction: "Build a short concept table mapping each infrastructure property to a possible empirical example."
  },
  {
    id: "algorithms-oppression",
    title: "Algorithms of Oppression: How Search Engines Reinforce Racism",
    citation: "Noble, S. U. (2018). NYU Press, introduction and chapter 1.",
    citationDetails: "Book chapter selection on search engines, commercial classification, racialized information systems, and public knowledge.",
    topic: "Platform governance",
    sourceType: "Book chapter",
    status: "Reviewed",
    readingTimeMinutes: 80,
    readingTimeBucket: "Long",
    priority: "Medium",
    whyItMatters: "Gives the project a concrete account of how classification systems distribute harm.",
    keyQuestion: "How should the literature review distinguish search ranking from broader algorithmic governance?",
    notes: "Already used in seminar response. Revisit examples for public-facing explanation of classification bias.",
    nextReviewAction: "Add to annotated bibliography with emphasis on information retrieval and social power."
  },
  {
    id: "do-artifacts-politics",
    title: "Do Artifacts Have Politics?",
    citation: "Winner, L. (1980). Daedalus, 109(1), 121-136.",
    citationDetails: "Classic essay on technological artifacts, political arrangements, urban design, and the social consequences of technical systems.",
    topic: "Infrastructure studies",
    sourceType: "Essay",
    status: "Skimmed",
    readingTimeMinutes: 35,
    readingTimeBucket: "Short",
    priority: "Low",
    whyItMatters: "Offers an accessible entry point for explaining why technical arrangements can carry political consequences.",
    keyQuestion: "How can the thesis use the artifacts-politics claim without reducing every design decision to intention?",
    notes: "Useful for framing a seminar discussion, but handle the Moses bridge example carefully and corroborate with later infrastructure scholarship.",
    nextReviewAction: "Re-read the first half and draft two sentences that separate affordance, intention, and institutional context."
  },
  {
    id: "governing-through-data",
    title: "Big Data in Education: The Digital Future of Learning, Policy and Practice",
    citation: "Williamson, B. (2017). SAGE, chapter 3.",
    citationDetails: "Book chapter on education data infrastructures, policy imaginaries, dashboards, and computational forms of governance.",
    topic: "Evaluation regimes",
    sourceType: "Book chapter",
    status: "Unread",
    readingTimeMinutes: 60,
    readingTimeBucket: "Medium",
    priority: "High",
    whyItMatters: "Closest fit for the current seminar paper on dashboards and institutional decision-making.",
    keyQuestion: "How do education metrics become policy instruments rather than neutral evidence?",
    notes: "Search target for dashboards, datafication, policy, institutional governance, and metrics.",
    nextReviewAction: "Read before drafting the seminar paper outline."
  },
  {
    id: "participatory-design",
    title: "Design Things",
    citation: "Ehn, P. (2008). Proceedings of the Tenth Anniversary Conference on Participatory Design, 92-101.",
    citationDetails: "Conference paper on participatory design, publics, infrastructuring, and democratic design things.",
    topic: "Method design",
    sourceType: "Paper",
    status: "In progress",
    readingTimeMinutes: 55,
    readingTimeBucket: "Medium",
    priority: "Low",
    whyItMatters: "Helps translate theory into possible workshop and interview methods.",
    keyQuestion: "Which participatory practices scale from system design to research design?",
    notes: "Good methods bridge but less urgent than literature review sources. Pair with maintenance and care.",
    nextReviewAction: "Finish methods section and note candidate workshop prompts."
  },
  {
    id: "unesco-open-science",
    title: "UNESCO Recommendation on Open Science",
    citation: "UNESCO. (2021). Recommendation on Open Science.",
    citationDetails: "Intergovernmental report defining open science values, access, research infrastructures, knowledge commons, and capacity-building priorities.",
    topic: "Knowledge politics",
    sourceType: "Report",
    status: "Unread",
    readingTimeMinutes: 30,
    readingTimeBucket: "Short",
    priority: "Low",
    whyItMatters: "Provides policy language for openness, infrastructure, and access beyond university-specific cases.",
    keyQuestion: "How do policy definitions of openness handle labor, maintenance, and unequal capacity?",
    notes: "Useful context for policy vocabulary. Do not let it dominate the theory section.",
    nextReviewAction: "Skim executive summary and pull definitions only if needed."
  },
  {
    id: "world-bank-digital-dividends",
    title: "World Development Report 2016: Digital Dividends",
    citation: "World Bank. (2016). World Development Report 2016: Digital Dividends.",
    citationDetails: "Policy report on digital infrastructure, development outcomes, institutional complements, access, and uneven benefits of connectivity.",
    topic: "Platform governance",
    sourceType: "Report",
    status: "Skimmed",
    readingTimeMinutes: 50,
    readingTimeBucket: "Medium",
    priority: "Low",
    whyItMatters: "Provides a policy-facing counterpoint to critical platform and infrastructure theory.",
    keyQuestion: "How do development reports define the benefits of digital infrastructure, and what assumptions about institutions do they carry?",
    notes: "Use selectively for policy vocabulary around access, dividends, complements, and governance. Good contrast with critical accounts of datafication and classification.",
    nextReviewAction: "Review overview chapter only and capture two claims that need critical qualification."
  }
];

const state = {
  search: "",
  topic: "All",
  sourceType: "All",
  status: "All",
  readingTimeBucket: "All",
  selectedId: null
};

const controls = {
  searchInput: document.querySelector("#searchInput"),
  topicFilter: document.querySelector("#topicFilter"),
  sourceFilter: document.querySelector("#sourceFilter"),
  statusFilter: document.querySelector("#statusFilter"),
  timeFilter: document.querySelector("#timeFilter"),
  resetFilters: document.querySelector("#resetFilters"),
  emptyReset: document.querySelector("#emptyReset"),
  resultCount: document.querySelector("#resultCount"),
  emptyState: document.querySelector("#emptyState"),
  readingList: document.querySelector("#readingList"),
  detailContent: document.querySelector("#detailContent"),
  detailHeading: document.querySelector("#detail-heading")
};

const priorityRank = { High: 1, Medium: 2, Low: 3 };

function uniqueOptions(key) {
  return ["All", ...new Set(readings.map((reading) => reading[key]))];
}

function labelFor(value) {
  return value === "All" ? "All readings" : value;
}

function populateSelect(select, options) {
  select.innerHTML = options.map((option) => `<option value="${option}">${labelFor(option)}</option>`).join("");
}

function sortReadings(items) {
  return [...items].sort((a, b) => {
    const priorityDiff = priorityRank[a.priority] - priorityRank[b.priority];
    return priorityDiff || a.readingTimeMinutes - b.readingTimeMinutes || a.title.localeCompare(b.title);
  });
}

function getMatches() {
  const query = state.search.trim().toLowerCase();
  return sortReadings(readings.filter((reading) => {
    const matchesSearch = !query || `${reading.title} ${reading.notes}`.toLowerCase().includes(query);
    return matchesSearch &&
      (state.topic === "All" || reading.topic === state.topic) &&
      (state.sourceType === "All" || reading.sourceType === state.sourceType) &&
      (state.status === "All" || reading.status === state.status) &&
      (state.readingTimeBucket === "All" || reading.readingTimeBucket === state.readingTimeBucket);
  }));
}

function metadata(reading) {
  return [reading.topic, reading.sourceType, reading.status, `${reading.readingTimeBucket} (${reading.readingTimeMinutes} min)`];
}

function renderList(matches) {
  controls.resultCount.textContent = `${matches.length} ${matches.length === 1 ? "reading" : "readings"}`;
  controls.emptyState.hidden = matches.length > 0;
  controls.readingList.hidden = matches.length === 0;
  controls.readingList.innerHTML = matches.map((reading) => `
    <li>
      <button class="reading-card" type="button" data-id="${reading.id}" aria-pressed="${reading.id === state.selectedId}" aria-label="Select reading: ${reading.title}">
        <span class="priority-badge">${reading.priority} priority</span>
        <h3>${reading.title}</h3>
        <p class="citation">${reading.citation}</p>
        <ul class="metadata">
          ${metadata(reading).map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </button>
    </li>
  `).join("");
}

function renderDetail(reading) {
  if (!reading) {
    controls.detailHeading.textContent = "No reading selected";
    controls.detailContent.innerHTML = `
      <div class="detail-block">
        <p>No detail is available because the current filters return no readings. Reset the shelf or broaden the search to continue reviewing.</p>
      </div>
    `;
    return;
  }

  controls.detailHeading.textContent = reading.title;
  controls.detailContent.innerHTML = `
    <div>
      <p class="detail-title">${reading.title}</p>
      <ul class="metadata">
        ${metadata(reading).map((item) => `<li>${item}</li>`).join("")}
        <li>${reading.priority} priority</li>
      </ul>
    </div>
    <section class="detail-block" aria-label="Citation">
      <h3>Citation</h3>
      <p>${reading.citation}</p>
    </section>
    <section class="detail-block" aria-label="Citation details">
      <h3>Citation details</h3>
      <p>${reading.citationDetails}</p>
    </section>
    <section class="detail-block" aria-label="Why it matters">
      <h3>Why it matters</h3>
      <p>${reading.whyItMatters}</p>
    </section>
    <section class="detail-block" aria-label="Key question">
      <h3>Key question</h3>
      <p>${reading.keyQuestion}</p>
    </section>
    <section class="detail-block" aria-label="Notes">
      <h3>Notes</h3>
      <p>${reading.notes}</p>
    </section>
    <section class="detail-block" aria-label="Next review action">
      <h3>Next review action</h3>
      <p>${reading.nextReviewAction}</p>
    </section>
  `;
}

function syncSelection(matches) {
  if (matches.length === 0) {
    state.selectedId = null;
    return;
  }

  const selectedIsVisible = matches.some((reading) => reading.id === state.selectedId);
  if (!selectedIsVisible) {
    state.selectedId = matches[0].id;
  }
}

function render() {
  const matches = getMatches();
  syncSelection(matches);
  renderList(matches);
  renderDetail(readings.find((reading) => reading.id === state.selectedId));
}

function resetFilters() {
  state.search = "";
  state.topic = "All";
  state.sourceType = "All";
  state.status = "All";
  state.readingTimeBucket = "All";
  controls.searchInput.value = "";
  controls.topicFilter.value = "All";
  controls.sourceFilter.value = "All";
  controls.statusFilter.value = "All";
  controls.timeFilter.value = "All";
  state.selectedId = sortReadings(readings)[0].id;
  render();
}

function bindEvents() {
  controls.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value;
    render();
  });

  controls.topicFilter.addEventListener("change", (event) => {
    state.topic = event.target.value;
    render();
  });

  controls.sourceFilter.addEventListener("change", (event) => {
    state.sourceType = event.target.value;
    render();
  });

  controls.statusFilter.addEventListener("change", (event) => {
    state.status = event.target.value;
    render();
  });

  controls.timeFilter.addEventListener("change", (event) => {
    state.readingTimeBucket = event.target.value;
    render();
  });

  controls.resetFilters.addEventListener("click", resetFilters);
  controls.emptyReset.addEventListener("click", resetFilters);

  controls.readingList.addEventListener("click", (event) => {
    const card = event.target.closest(".reading-card");
    if (!card) return;
    state.selectedId = card.dataset.id;
    render();
  });
}

function init() {
  populateSelect(controls.topicFilter, uniqueOptions("topic"));
  populateSelect(controls.sourceFilter, uniqueOptions("sourceType"));
  populateSelect(controls.statusFilter, uniqueOptions("status"));
  populateSelect(controls.timeFilter, uniqueOptions("readingTimeBucket"));
  state.selectedId = sortReadings(readings)[0].id;
  bindEvents();
  render();
}

init();
