// Experience Page - ES6 Module

import { createNavbar } from "../components/navbar.js";
import { createFooter } from "../components/footer.js";
import { experience, education } from "../data/portfolio.js";

function init() {
  const app = document.getElementById("app");
  if (!app) return;

  // Insert navbar and footer
  const navbar = createNavbar();
  app.insertBefore(navbar, app.firstChild);

  const footer = createFooter();
  app.appendChild(footer);

  // Render work experience
  const workContainer = document.getElementById("work-experience");
  if (workContainer) {
    workContainer.innerHTML = `
      <div class="flex items-center gap-3 mb-8 fade-in" style="animation-delay: 0.2s;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-primary">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
        </svg>
        <h2 class="text-xl font-mono">
          <span class="syntax-keyword">const</span>
          <span class="syntax-variable"> workExperience</span>
          <span class="syntax-operator"> =</span>
          <span class="syntax-operator"> [</span>
        </h2>
      </div>

      <div class="relative pl-6 md:pl-12">
        <div class="absolute left-0 md:left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent"></div>
        ${experience
          .map(
            (job, index) => `
          <div class="relative mb-12 last:mb-0 fade-in" style="animation-delay: ${0.3 + index * 0.15}s;">
            <div class="absolute -left-6 md:-left-8 top-0 w-4 h-4 rounded-full bg-primary border-4 border-background"></div>
            <div class="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/30 transition-colors group">
              <div class="p-6 border-b border-border bg-secondary/20">
                <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h3 class="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      ${job.role}
                    </h3>
                    <p class="text-primary font-medium">${job.company}</p>
                  </div>
                  <div class="flex flex-col md:items-end gap-1 text-sm text-muted-foreground">
                    <div class="flex items-center gap-2">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                        <line x1="16" y1="2" x2="16" y2="6"/>
                        <line x1="8" y1="2" x2="8" y2="6"/>
                        <line x1="3" y1="10" x2="21" y2="10"/>
                      </svg>
                      <span class="font-mono">${job.period}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                      <span>${job.location}</span>
                    </div>
                  </div>
                </div>
                <div class="mt-3">
                  <span class="inline-block px-2 py-1 text-xs font-mono rounded ${
                    job.type === "full-time"
                      ? "bg-primary/10 text-primary"
                      : "bg-accent/10 text-accent"
                  }">
                    ${job.type}
                  </span>
                </div>
              </div>
              <div class="p-6">
                <div class="space-y-4">
                  ${job.highlights
                    .map(
                      (highlight, i) => `
                    <div class="flex items-start gap-3">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-primary shrink-0 mt-0.5">
                        <polyline points="9 18 15 12 9 6"/>
                      </svg>
                      <div>
                        <p class="text-foreground/90">${highlight.text}</p>
                        <p class="text-sm text-terminal-green font-mono mt-1">
                          → ${highlight.metrics}
                        </p>
                        <div class="flex flex-wrap gap-1 mt-2">
                          ${highlight.tech
                            .map(
                              (tech) => `
                            <span class="px-2 py-0.5 bg-secondary text-xs font-mono text-muted-foreground rounded">
                              ${tech}
                            </span>
                          `,
                            )
                            .join("")}
                        </div>
                      </div>
                    </div>
                  `,
                    )
                    .join("")}
                </div>
              </div>
            </div>
          </div>
        `,
          )
          .join("")}
      </div>

      <p class="font-mono text-muted-foreground pl-6 md:pl-12 mt-4 fade-in" style="animation-delay: 0.8s;">
        <span class="syntax-operator">];</span>
      </p>
    `;
  }

  // Render education
  const educationContainer = document.getElementById("education");
  if (educationContainer) {
    educationContainer.innerHTML = `
      <div class="flex items-center gap-3 mb-8 fade-in" style="animation-delay: 0.9s;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-primary">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
          <path d="M6 12v5c3 3 9 3 12 0v-5"/>
        </svg>
        <h2 class="text-xl font-mono">
          <span class="syntax-keyword">const</span>
          <span class="syntax-variable"> education</span>
          <span class="syntax-operator"> =</span>
          <span class="syntax-operator"> [</span>
        </h2>
      </div>

      <div class="grid md:grid-cols-2 gap-8 pl-6 md:pl-12">
        ${education
          .map(
            (edu, index) => `
          <div class="bg-card border border-border rounded-lg p-6 hover:border-primary/30 transition-colors fade-in" style="animation-delay: ${1 + index * 0.1}s;">
            <div class="flex items-start justify-between gap-4 mb-4">
              <div>
                <h3 class="font-semibold text-foreground">${edu.institution}</h3>
                <p class="text-primary text-sm">${edu.degree}</p>
              </div>
              ${edu.current ? '<span class="px-2 py-1 bg-primary/10 text-primary text-xs font-mono rounded animate-pulse">current</span>' : ""}
            </div>
            <div class="space-y-2 text-sm text-muted-foreground">
              <div class="flex items-center gap-2">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                <span class="font-mono">${edu.period}</span>
              </div>
              <div class="flex items-center gap-2">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>${edu.location}</span>
              </div>
              ${edu.gpa ? `<p class="syntax-number font-mono">GPA: ${edu.gpa}</p>` : ""}
            </div>
            <div class="mt-4 pt-4 border-t border-border">
              <p class="text-xs text-muted-foreground mb-2">Relevant Coursework:</p>
              <div class="flex flex-wrap gap-1">
                ${edu.coursework
                  .slice(0, 3)
                  .map(
                    (course) => `
                  <span class="px-2 py-0.5 bg-secondary text-xs text-muted-foreground rounded">
                    ${course}
                  </span>
                `,
                  )
                  .join("")}
                ${edu.coursework.length > 3 ? `<span class="px-2 py-0.5 text-xs text-muted-foreground/50">+${edu.coursework.length - 3}</span>` : ""}
              </div>
            </div>
          </div>
        `,
          )
          .join("")}
      </div>

      <p class="font-mono text-muted-foreground pl-6 md:pl-12 mt-4 fade-in" style="animation-delay: 1.2s;">
        <span class="syntax-operator">];</span>
      </p>
    `;
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
