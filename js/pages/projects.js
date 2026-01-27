// Projects Page - ES6 Module

import { createNavbar } from "../components/navbar.js";
import { createFooter } from "../components/footer.js";
import { projects } from "../data/portfolio.js";

const categories = ["all", "desktop", "fullstack", "ml", "frontend"];
const categoryEmojis = {
  all: "🌟",
  desktop: "💻",
  fullstack: "🚀",
  ml: "🤖",
  frontend: "🎨",
};

function init() {
  const app = document.getElementById("app");
  if (!app) return;

  // Insert navbar and footer
  const navbar = createNavbar();
  app.insertBefore(navbar, app.firstChild);

  const footer = createFooter();
  app.appendChild(footer);

  let activeCategory = "all";

  // Render filters
  const filtersContainer = document.getElementById("category-filters");
  if (filtersContainer) {
    filtersContainer.innerHTML = categories
      .map(
        (category) => `
      <button
        class="category-filter px-4 py-2 rounded-lg font-mono text-sm flex items-center gap-2 transition-all ${
          activeCategory === category
            ? "bg-primary text-primary-foreground"
            : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
        }"
        data-category="${category}"
      >
        <span>${categoryEmojis[category]}</span>
        <span>${category}</span>
      </button>
    `,
      )
      .join("");

    // Filter click handlers
    filtersContainer.querySelectorAll(".category-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category");
        renderProjects();
        updateFilters();
      });
    });
  }

  function updateFilters() {
    const filteredProjects =
      activeCategory === "all"
        ? projects
        : projects.filter((p) => p.category === activeCategory);

    filtersContainer.querySelectorAll(".category-filter").forEach((btn) => {
      const category = btn.getAttribute("data-category");
      if (category === activeCategory) {
        btn.className =
          "category-filter px-4 py-2 rounded-lg font-mono text-sm flex items-center gap-2 transition-all bg-primary text-primary-foreground";
        btn.innerHTML = `
          <span>${categoryEmojis[category]}</span>
          <span>${category}</span>
          <span class="text-xs opacity-70">(${filteredProjects.length})</span>
        `;
      } else {
        btn.className =
          "category-filter px-4 py-2 rounded-lg font-mono text-sm flex items-center gap-2 transition-all bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground";
        btn.innerHTML = `
          <span>${categoryEmojis[category]}</span>
          <span>${category}</span>
        `;
      }
    });
  }

  function renderProjects() {
    const container = document.getElementById("projects-container");
    if (!container) return;

    const filteredProjects =
      activeCategory === "all"
        ? projects
        : projects.filter((p) => p.category === activeCategory);

    container.innerHTML = `
      <div class="absolute left-4 top-0 bottom-0 w-0.5 bg-border md:left-8"></div>
      <div class="space-y-8 flex flex-col gap-6">
        ${filteredProjects
          .map(
            (project, index) => `
          <div class="git-commit group fade-in" style="animation-delay: ${index * 0.1}s;">
            <div class="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-background group-hover:scale-125 transition-transform"></div>
            <div class="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors ml-4 md:ml-8">
              <div class="flex items-center justify-between p-4 border-b border-border bg-secondary/30">
                <div class="flex items-center gap-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-primary">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                  <span class="font-mono text-xs text-muted-foreground">
                    commit: ${project.id.slice(0, 7)}
                  </span>
                  <span class="bg-accent/20 text-accent px-2 py-0.5 rounded text-xs font-mono">${project.category}</span>
                </div>
                <div class="flex items-center gap-2">
                  ${
                    project.github
                      ? `
                    <a href="${project.github}" target="_blank" rel="noopener noreferrer" 
                       class="p-2 text-muted-foreground hover:text-primary transition-colors" 
                       aria-label="View source">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                      </svg>
                    </a>
                  `
                      : ""
                  }
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-muted-foreground">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </div>
              </div>
              <div class="p-6">
                <div class="flex items-start gap-4">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="p-2 bg-primary/10 text-primary rounded-lg shrink-0">
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
                  </svg>
                  <div class="flex-1 min-w-0">
                    <h2 class="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                      ${project.name}
                    </h2>
                    <p class="text-muted-foreground mb-4">${project.description}</p>
                    <div class="mb-4 space-y-2">
                      ${project.highlights
                        .map(
                          (highlight) => `
                        <div class="flex items-start gap-2 text-sm">
                          <span class="text-terminal-green font-mono">+</span>
                          <span class="text-foreground/80">${highlight}</span>
                        </div>
                      `,
                        )
                        .join("")}
                    </div>
                    <div class="flex flex-wrap gap-2">
                      ${project.tech
                        .map(
                          (tech) => `
                        <span class="px-2 py-1 bg-secondary text-xs font-mono text-muted-foreground rounded border border-border">
                          ${tech}
                        </span>
                      `,
                        )
                        .join("")}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `,
          )
          .join("")}
        <div class="relative pl-8 pt-8 md:pl-12">
          <div class="absolute left-4 md:left-8 top-0 w-0.5 h-8 bg-gradient-to-b from-border to-transparent"></div>
          <p class="text-sm font-mono text-muted-foreground">
            <span class="syntax-comment">// More projects coming soon...</span>
          </p>
        </div>
      </div>
    `;
  }

  renderProjects();
  updateFilters();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
