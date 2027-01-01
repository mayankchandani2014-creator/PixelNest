
"use strict";

/* =========================================================
   PIXELNEST — TOOL DATABASE
   Expanded descriptions and practical tool information.
   ========================================================= */

const toolInformation = {
  "canva": {
    name: "Canva",
    category: "Design",
    symbol: "C",
    description: "Canva is a visual design platform that helps people create presentations, posters, social media graphics, invitations, infographics and other creative projects. Its template-based editor makes it approachable for beginners while offering room to develop more advanced design skills.",
    level: "Beginner friendly",
    bestFor: "Graphic design and visual communication",
    url: "https://www.canva.com/",
    features: [
      "Create presentations, posters, flyers and social media graphics.",
      "Start projects using ready-made templates and layouts.",
      "Add text, images, shapes, illustrations and other design elements.",
      "Organise information into visually appealing presentations.",
      "Experiment with typography, colour combinations and composition.",
      "Develop visual communication and creative design skills."
    ]
  },

  "khan-academy": {
    name: "Khan Academy",
    category: "Learning",
    symbol: "K",
    description: "Khan Academy is an educational learning platform offering lessons, explanations and practice activities across subjects such as mathematics, science, computing, history and more. Learners can explore topics at their own pace and strengthen their understanding through guided practice.",
    level: "Beginner friendly",
    bestFor: "Independent learning and subject practice",
    url: "https://www.khanacademy.org/",
    features: [
      "Explore lessons across a wide range of school subjects.",
      "Build understanding through instructional videos and explanations.",
      "Practise concepts with interactive exercises.",
      "Review topics that need additional attention.",
      "Learn at an individual pace and revisit material when needed.",
      "Develop problem-solving and independent learning habits."
    ]
  },

  "photopea": {
    name: "Photopea",
    category: "Editing",
    symbol: "P",
    description: "Photopea is a browser-based image editor designed for creating and editing visual content. Its editing workspace includes layers, selections, masks, text and image adjustments, making it useful for graphics, photo editing and more detailed creative projects.",
    level: "Beginner to advanced",
    bestFor: "Image editing and graphic projects",
    url: "https://www.photopea.com/",
    features: [
      "Edit images directly in a web browser.",
      "Work with layers to organise different parts of a design.",
      "Use selections and masks for more controlled editing.",
      "Add and format text within graphics.",
      "Adjust images and experiment with visual effects.",
      "Explore more detailed editing workflows as your skills develop."
    ]
  },

  "codepen": {
    name: "CodePen",
    category: "Coding",
    symbol: "⌘",
    description: "CodePen is an online development playground focused on front-end web technologies. It lets developers experiment with HTML, CSS and JavaScript, see changes in a live preview and share small web projects with others.",
    level: "Beginner to advanced",
    bestFor: "Front-end development and coding experiments",
    url: "https://codepen.io/",
    features: [
      "Experiment with HTML to structure web pages.",
      "Use CSS to style layouts, typography and visual elements.",
      "Add JavaScript to make projects interactive.",
      "See code changes through a live project preview.",
      "Explore examples and experiments shared by the community.",
      "Practise individual coding concepts without setting up a full project."
    ]
  },

  "chatgpt": {
    name: "ChatGPT",
    category: "AI",
    symbol: "AI",
    description: "ChatGPT is an AI assistant that can help people explore ideas, understand unfamiliar concepts, organise information, draft original content and work through problems. It is useful as an interactive learning and brainstorming companion, but its responses should be checked for accuracy.",
    level: "Beginner friendly",
    bestFor: "Learning, brainstorming and assistance",
    url: "https://chatgpt.com/",
    features: [
      "Ask questions and explore unfamiliar subjects.",
      "Request step-by-step explanations of difficult concepts.",
      "Brainstorm ideas for creative and educational projects.",
      "Organise notes, plans and information.",
      "Get help understanding code and troubleshooting errors.",
      "Review important facts using reliable sources rather than assuming every AI response is correct."
    ]
  },

  "perplexity": {
    name: "Perplexity",
    category: "AI",
    symbol: "P",
    description: "Perplexity is an AI-powered research and answer platform that helps users investigate questions using information from online sources. Its source references can help readers explore where information comes from and continue researching a topic.",
    level: "Beginner friendly",
    bestFor: "Research and information discovery",
    url: "https://www.perplexity.ai/",
    features: [
      "Explore questions across a variety of subjects.",
      "Discover information from online sources.",
      "Follow source references to investigate original material.",
      "Compare explanations and perspectives on a topic.",
      "Use follow-up questions to explore a subject in more depth.",
      "Practise evaluating sources and checking information."
    ]
  },

  "notion": {
    name: "Notion",
    category: "Productivity",
    symbol: "N",
    description: "Notion is a flexible digital workspace for organising notes, documents, projects and information. Its pages and databases can be arranged into personalised systems for planning work, collecting research and keeping track of ongoing projects.",
    level: "Beginner to intermediate",
    bestFor: "Organisation and project planning",
    url: "https://www.notion.so/",
    features: [
      "Create organised pages for notes and documents.",
      "Build task lists and project planning systems.",
      "Collect research and reference material in one workspace.",
      "Arrange information using tables, lists and databases.",
      "Connect related pages to create structured workspaces.",
      "Develop a personal system for managing projects and ideas."
    ]
  },

  "google-docs": {
    name: "Google Docs",
    category: "Productivity",
    symbol: "G",
    description: "Google Docs is an online word-processing tool for writing, editing and organising documents. It supports text formatting, document structure, comments and collaboration, making it useful for assignments, reports, notes and other written projects.",
    level: "Beginner friendly",
    bestFor: "Writing and collaborative documents",
    url: "https://docs.google.com/",
    features: [
      "Write and edit documents online.",
      "Format text using headings, lists and paragraph styles.",
      "Organise longer documents with a clear structure.",
      "Add comments and suggestions when collaborating.",
      "Work with others on shared documents.",
      "Prepare assignments, reports, notes and written projects."
    ]
  },

  "excalidraw": {
    name: "Excalidraw",
    category: "Creativity",
    symbol: "E",
    description: "Excalidraw is a digital whiteboard for creating hand-drawn-style diagrams, sketches and visual explanations. Its simple drawing environment is useful for mapping ideas, explaining processes and planning projects visually.",
    level: "Beginner friendly",
    bestFor: "Diagrams and visual brainstorming",
    url: "https://excalidraw.com/",
    features: [
      "Create diagrams using shapes, lines and arrows.",
      "Sketch ideas using a simple hand-drawn visual style.",
      "Map out processes and explain how things connect.",
      "Build flowcharts and visual plans.",
      "Arrange information into easy-to-follow diagrams.",
      "Use visual brainstorming to organise complex ideas."
    ]
  },

  "scratch": {
    name: "Scratch",
    category: "Creativity",
    symbol: "S",
    description: "Scratch is a creative coding platform developed by the MIT Media Lab. It uses visual programming blocks to help beginners understand programming concepts while creating interactive stories, animations, games and other projects.",
    level: "Beginner friendly",
    bestFor: "Learning programming through creative projects",
    url: "https://scratch.mit.edu/",
    features: [
      "Create interactive stories using visual programming blocks.",
      "Build animations with characters and backgrounds.",
      "Experiment with events, loops and conditions.",
      "Create simple games with interactive controls.",
      "Understand programming logic without starting with complex syntax.",
      "Explore and learn from projects shared by other creators."
    ]
  },

  "wolfram-alpha": {
    name: "Wolfram Alpha",
    category: "Learning",
    symbol: "W",
    description: "Wolfram Alpha is a computational knowledge engine that can process mathematical expressions and answer structured factual questions. It is useful for exploring calculations, mathematical concepts, data and relationships across different subjects.",
    level: "Beginner to advanced",
    bestFor: "Mathematics and computational exploration",
    url: "https://www.wolframalpha.com/",
    features: [
      "Explore mathematical expressions and calculations.",
      "Investigate equations and mathematical relationships.",
      "Work with numerical information and data.",
      "Explore questions across science and other knowledge areas.",
      "Examine different representations of mathematical results.",
      "Use computational results to support further learning and investigation."
    ]
  },

  "replit": {
    name: "Replit",
    category: "Coding",
    symbol: "R",
    description: "Replit is an online development environment for writing, running and experimenting with code. It provides a browser-based workspace for programming projects and supports a range of languages and development workflows.",
    level: "Beginner to advanced",
    bestFor: "Programming and development projects",
    url: "https://replit.com/",
    features: [
      "Write and run code in an online development environment.",
      "Explore different programming languages.",
      "Build and experiment with small programming projects.",
      "Test code and investigate errors.",
      "Organise project files within a development workspace.",
      "Develop programming skills through practical experimentation."
    ]
  }
};


/* =========================================================
   DOM HELPERS
   ========================================================= */

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];


/* =========================================================
   LOCAL STORAGE
   ========================================================= */

const storage = {
  get(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }
};


/* =========================================================
   APPLICATION STATE
   ========================================================= */

let favourites = storage.get("pixelnestFavourites", []);
let recentlyViewed = storage.get("pixelnestRecentlyViewed", []);

let currentCategory = "all";
let currentTool = null;
let notificationTimeout = null;
let lastFocusedElement = null;

if (!Array.isArray(favourites)) favourites = [];
if (!Array.isArray(recentlyViewed)) recentlyViewed = [];

const validIds = Object.keys(toolInformation);

favourites = [...new Set(
  favourites.filter(id => validIds.includes(id))
)];

recentlyViewed = [...new Set(
  recentlyViewed.filter(id => validIds.includes(id))
)].slice(0, 6);


/* =========================================================
   ELEMENT REFERENCES
   ========================================================= */

const toolsGrid = $("#toolsGrid");
const toolModal = $("#toolModal");

const modalTitle = $("#modalTitle");
const modalDescription = $("#modalDescription");
const modalCategory = $("#modalCategory");
const modalSymbol = $("#modalSymbol");
const modalLevel = $("#modalLevel");
const modalBestFor = $("#modalBestFor");
const modalFeatures = $("#modalFeatures");
const modalVisit = $("#modalVisit");


/* =========================================================
   COLLECTION STORAGE
   ========================================================= */

function saveCollections() {
  storage.set("pixelnestFavourites", favourites);
  storage.set("pixelnestRecentlyViewed", recentlyViewed);
}


/* =========================================================
   NOTIFICATIONS
   ========================================================= */

function notify(title, message, icon = "✦") {
  const notification = $("#pixelnestNotification");
  if (!notification) return;

  $("#notificationTitle").textContent = title;
  $("#notificationText").textContent = message;
  $("#notificationIcon").textContent = icon;

  notification.hidden = false;

  clearTimeout(notificationTimeout);

  notificationTimeout = setTimeout(() => {
    notification.hidden = true;
  }, 3000);
}


/* =========================================================
   TOOL CARD HELPERS
   ========================================================= */

function getToolCard(id) {
  return $(`.tool-card[data-tool="${id}"]`);
}

function makeCard(id) {
  const original = getToolCard(id);
  if (!original) return null;

  return original.cloneNode(true);
}


/* =========================================================
   FAVOURITES
   ========================================================= */

function updateFavouriteButtons() {
  $$(".tool-card").forEach(card => {
    const id = card.dataset.tool;
    const button = $('[data-action="favourite"]', card);

    if (!button) return;

    const active = favourites.includes(id);

    button.classList.toggle("is-favourite", active);
    button.textContent = active ? "♥" : "♡";

    button.setAttribute("aria-pressed", String(active));

    const name = toolInformation[id]?.name || "tool";

    button.setAttribute(
      "aria-label",
      `${active ? "Remove" : "Add"} ${name} ${active ? "from" : "to"} favourites`
    );
  });
}

function renderFavourites() {
  const grid = $("#favouritesGrid");
  grid.replaceChildren();

  favourites.forEach(id => {
    const card = makeCard(id);

    if (card) grid.appendChild(card);
  });

  $("#emptyFavourites").hidden = favourites.length > 0;
  $("#dashboardFavouriteCount").textContent = favourites.length;

  updateFavouriteButtons();
}

function toggleFavourite(id) {
  const info = toolInformation[id];
  if (!info) return;

  if (favourites.includes(id)) {
    favourites = favourites.filter(item => item !== id);

    notify(
      "Removed from favourites",
      `${info.name} was removed from your collection.`,
      "♡"
    );
  } else {
    favourites.push(id);

    notify(
      "Added to favourites",
      `${info.name} was saved to your collection.`,
      "♥"
    );
  }

  saveCollections();
  renderFavourites();
  updateFavouriteButtons();
}


/* =========================================================
   RECENTLY VIEWED
   ========================================================= */

function renderRecentlyViewed() {
  const grid = $("#recentlyViewedGrid");
  grid.replaceChildren();

  recentlyViewed.forEach(id => {
    const card = makeCard(id);

    if (card) grid.appendChild(card);
  });

  $("#emptyRecentlyViewed").hidden = recentlyViewed.length > 0;

  updateFavouriteButtons();
}

function addToRecentlyViewed(id) {
  recentlyViewed = [
    id,
    ...recentlyViewed.filter(item => item !== id)
  ].slice(0, 6);

  saveCollections();
  renderRecentlyViewed();
}


/* =========================================================
   TOOL MODAL
   ========================================================= */

function openModal(id) {
  const info = toolInformation[id];

  if (!info || !toolModal) return;

  currentTool = id;
  lastFocusedElement = document.activeElement;

  modalTitle.textContent = info.name;
  modalDescription.textContent = info.description;
  modalCategory.textContent = info.category.toUpperCase();
  modalSymbol.textContent = info.symbol;
  modalLevel.textContent = info.level;
  modalBestFor.textContent = info.bestFor;

  modalVisit.href = info.url;
  modalVisit.target = "_blank";
  modalVisit.rel = "noopener noreferrer";

  modalFeatures.replaceChildren();

  info.features.forEach(feature => {
    const li = document.createElement("li");

    li.textContent = feature;

    modalFeatures.appendChild(li);
  });

  toolModal.hidden = false;
  document.body.style.overflow = "hidden";

  addToRecentlyViewed(id);

  $("#closeModal").focus();
}

function closeModal() {
  if (!toolModal || toolModal.hidden) return;

  toolModal.hidden = true;

  document.body.style.overflow = "";

  currentTool = null;

  if (
    lastFocusedElement &&
    typeof lastFocusedElement.focus === "function"
  ) {
    lastFocusedElement.focus();
  }
}


/* =========================================================
   CARD INTERACTIONS
   ========================================================= */

function handleCardAction(event) {
  const favouriteButton = event.target.closest(
    '[data-action="favourite"]'
  );

  if (favouriteButton) {
    event.preventDefault();
    event.stopPropagation();

    const card = favouriteButton.closest(".tool-card");

    if (card) toggleFavourite(card.dataset.tool);

    return;
  }

  const previewButton = event.target.closest(
    '[data-action="preview"]'
  );

  if (previewButton) {
    const card = previewButton.closest(".tool-card");

    if (card) openModal(card.dataset.tool);
  }
}


/* =========================================================
   SEARCH, FILTERING AND SORTING
   ========================================================= */

function applyFilters() {
  const searchTerm = $("#toolSearch").value.trim().toLowerCase();
  const sortMode = $("#toolSort").value;

  const cards = $$(".tool-card", toolsGrid);

  const sorted = [...cards].sort((a, b) => {
    const nameA = toolInformation[a.dataset.tool].name.toLowerCase();
    const nameB = toolInformation[b.dataset.tool].name.toLowerCase();

    if (sortMode === "az") {
      return nameA.localeCompare(nameB);
    }

    if (sortMode === "za") {
      return nameB.localeCompare(nameA);
    }

    if (sortMode === "category") {
      const categoryCompare = a.dataset.category.localeCompare(
        b.dataset.category
      );

      return categoryCompare || nameA.localeCompare(nameB);
    }

    return validIds.indexOf(a.dataset.tool) -
      validIds.indexOf(b.dataset.tool);
  });

  sorted.forEach(card => toolsGrid.appendChild(card));

  let visibleCount = 0;

  sorted.forEach(card => {
    const info = toolInformation[card.dataset.tool];

    const matchesCategory =
      currentCategory === "all" ||
      card.dataset.category === currentCategory;

    /*
      Search now includes:
      - Tool name
      - Category
      - Description
      - Best-for information
      - Every feature
    */

    const searchable = [
      info.name,
      info.category,
      info.description,
      info.bestFor,
      info.level,
      ...info.features
    ].join(" ").toLowerCase();

    const matchesSearch = searchable.includes(searchTerm);

    const visible = matchesCategory && matchesSearch;

    card.hidden = !visible;

    if (visible) visibleCount++;
  });

  $("#toolCount").textContent =
    `Showing ${visibleCount} ${visibleCount === 1 ? "tool" : "tools"}`;

  $("#noResults").hidden = visibleCount !== 0;
}

function setCategory(category) {
  currentCategory = category;

  $$(".filter-button").forEach(button => {
    const active = button.dataset.category === category;

    button.classList.toggle("active", active);

    button.setAttribute("aria-pressed", String(active));
  });

  applyFilters();
}


/* =========================================================
   FILTER EVENT LISTENERS
   ========================================================= */

$$(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    setCategory(button.dataset.category);
  });
});

$("#toolSearch").addEventListener("input", applyFilters);

$("#toolSort").addEventListener("change", applyFilters);

$("#resetTools").addEventListener("click", () => {
  $("#toolSearch").value = "";
  $("#toolSort").value = "featured";

  setCategory("all");
});


/* =========================================================
   CARD EVENT LISTENERS
   ========================================================= */

toolsGrid.addEventListener("click", handleCardAction);

$("#favouritesGrid").addEventListener(
  "click",
  handleCardAction
);

$("#recentlyViewedGrid").addEventListener(
  "click",
  handleCardAction
);


/* =========================================================
   FEATURED TOOLS
   ========================================================= */

$$("[data-featured-tool]").forEach(button => {
  button.addEventListener("click", () => {
    const id = button.dataset.featuredTool;

    document.querySelector("#tools").scrollIntoView({
      behavior: "smooth"
    });

    openModal(id);
  });
});


/* =========================================================
   FEATURE FILTERS
   ========================================================= */

$$("[data-feature-filter]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector("#tools").scrollIntoView({
      behavior: "smooth"
    });

    $("#toolSearch").value = "";

    setCategory(button.dataset.featureFilter);
  });
});


/* =========================================================
   MODAL EVENT LISTENERS
   ========================================================= */

$("#closeModal").addEventListener("click", closeModal);

$("[data-close-modal]").addEventListener(
  "click",
  closeModal
);

toolModal.addEventListener("click", event => {
  if (event.target === toolModal) {
    closeModal();
  }
});


/* =========================================================
   KEYBOARD ACCESSIBILITY
   ========================================================= */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
    closeMobileMenu();

    $("#pixelnestNotification").hidden = true;
  }

  if (
    event.key === "Tab" &&
    toolModal &&
    !toolModal.hidden
  ) {
    const focusable = $$(
      'button:not([disabled]),a[href],input:not([disabled]),select:not([disabled])',
      toolModal
    ).filter(element => element.offsetParent !== null);

    if (!focusable.length) return;

    const firstElement = focusable[0];
    const lastElement = focusable[focusable.length - 1];

    if (
      event.shiftKey &&
      document.activeElement === firstElement
    ) {
      event.preventDefault();
      lastElement.focus();
    } else if (
      !event.shiftKey &&
      document.activeElement === lastElement
    ) {
      event.preventDefault();
      firstElement.focus();
    }
  }
});


/* =========================================================
   NOTIFICATION CONTROLS
   ========================================================= */

$("#closeNotification").addEventListener("click", () => {
  $("#pixelnestNotification").hidden = true;
});


/* =========================================================
   MOBILE NAVIGATION
   ========================================================= */

const menuToggle = $("#mobileMenuToggle");
const navigation = $("#mainNavigation");

function closeMobileMenu() {
  navigation.classList.remove("open");

  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );
});

navigation.addEventListener("click", event => {
  if (event.target.closest("a")) {
    closeMobileMenu();
  }
});

document.addEventListener("click", event => {
  if (
    !navigation.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    closeMobileMenu();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) {
    closeMobileMenu();
  }
});


/* =========================================================
   PERSONALISATION
   ========================================================= */

let selectedTheme = storage.get("pixelnestTheme", "dark");
let selectedAccent = storage.get("pixelnestAccent", "purple");
let savedName = storage.get("pixelnestName", "");

const accentColours = {
  purple: {
    accent: "#a77bff",
    strong: "#8552ed",
    rgb: "167,123,255"
  },

  blue: {
    accent: "#69a8ff",
    strong: "#397fe0",
    rgb: "105,168,255"
  },

  pink: {
    accent: "#ff83bd",
    strong: "#df4d91",
    rgb: "255,131,189"
  },

  green: {
    accent: "#6ed9a5",
    strong: "#35a978",
    rgb: "110,217,165"
  }
};

function applyTheme() {
  const isLight = selectedTheme === "light";

  document.body.classList.toggle("light-theme", isLight);

  document.documentElement.style.colorScheme =
    isLight ? "light" : "dark";

  $("#themeToggle").setAttribute(
    "aria-pressed",
    String(isLight)
  );

  $("#themeLabel").textContent =
    isLight ? "Light mode" : "Dark mode";
}

function applyAccent() {
  const colour =
    accentColours[selectedAccent] || accentColours.purple;

  document.documentElement.style.setProperty(
    "--accent",
    colour.accent
  );

  document.documentElement.style.setProperty(
    "--accent-strong",
    colour.strong
  );

  document.documentElement.style.setProperty(
    "--accent-rgb",
    colour.rgb
  );
}

function applyWelcomeName() {
  const heading = $("#dashboardWelcome");
  const name = savedName.trim();

  heading.replaceChildren();

  if (name) {
    heading.append(
      document.createTextNode("Welcome back, ")
    );

    const span = document.createElement("span");

    span.textContent = name + ".";

    heading.appendChild(span);
  } else {
    heading.append(
      document.createTextNode("Welcome to ")
    );

    const span = document.createElement("span");

    span.textContent = "PixelNest.";

    heading.appendChild(span);
  }
}

$("#themeToggle").addEventListener("click", () => {
  selectedTheme =
    selectedTheme === "dark" ? "light" : "dark";

  applyTheme();
});

$("#saveSettings").addEventListener("click", () => {
  savedName = $("#welcomeName").value.trim().slice(0, 25);

  selectedAccent = $("#accentColour").value;

  const success =
    storage.set("pixelnestTheme", selectedTheme) &&
    storage.set("pixelnestAccent", selectedAccent) &&
    storage.set("pixelnestName", savedName);

  applyTheme();
  applyAccent();
  applyWelcomeName();

  $("#settingsMessage").textContent = success
    ? "Your preferences have been saved."
    : "Your settings could not be saved in this browser.";

  if (success) {
    notify(
      "Preferences saved",
      "Your PixelNest settings have been updated."
    );
  }
});


/* =========================================================
   INITIALISE PERSONALISATION
   ========================================================= */

$("#welcomeName").value = savedName;

$("#accentColour").value =
  accentColours[selectedAccent] ? selectedAccent : "purple";

if (!accentColours[selectedAccent]) {
  selectedAccent = "purple";
}

if (selectedTheme !== "light") {
  selectedTheme = "dark";
}

applyTheme();
applyAccent();
applyWelcomeName();


/* =========================================================
   DASHBOARD AND FOOTER
   ========================================================= */

$("#dashboardToolCount").textContent = validIds.length;

$("#dashboardCategoryCount").textContent = new Set(
  $$(".tool-card", toolsGrid).map(card => card.dataset.category)
).size;

$("#currentYear").textContent =
  new Date().getFullYear();


/* =========================================================
   ACTIVE NAVIGATION INDICATOR
   ========================================================= */

const sections = $$("main section[id]");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        $$(".navigation a").forEach(link => {
          const active =
            link.getAttribute("href") === `#${entry.target.id}`;

          link.classList.toggle("active", active);
        });
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px"
    }
  );

  sections.forEach(section => {
    sectionObserver.observe(section);
  });
}


/* =========================================================
   REVEAL ANIMATIONS
   ========================================================= */

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  $$(".reveal").forEach(element => {
    revealObserver.observe(element);
  });

} else {
  $$(".reveal").forEach(element => {
    element.classList.add("visible");
  });
}


/* =========================================================
   INITIAL SETUP
   ========================================================= */

renderFavourites();
renderRecentlyViewed();
updateFavouriteButtons();
applyFilters();
