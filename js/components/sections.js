// Section Components - Vanilla ES6+

import {
  personalInfo,
  education,
  skills,
  projects,
  experience,
} from "../data/portfolio.js";

export function createAboutSection() {
  const section = document.createElement("section");
  section.id = "about";
  section.className = "section";

  section.innerHTML = `
    <div class="container max-w-5xl">
      <div class="section-header mb-16">
        <div class="section-divider"></div>
        <h2 class="section-title font-mono">
          <span class="syntax-comment">// </span>
          <span class="syntax-function">about</span>
          <span class="syntax-operator">(</span>
          <span class="syntax-string">"me"</span>
          <span class="syntax-operator">)</span>
        </h2>
        <div class="section-divider"></div>
      </div>

      <div class="grid md:grid-cols-2 gap-8">
        <!-- Bio Card -->
        <div class="code-block fade-in">
          <div class="code-header">
            <span>bio.md</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
          </div>
          <div class="p-6 space-y-4">
            <div class="flex items-center gap-3 text-muted-foreground">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-primary">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span class="font-mono text-sm">${personalInfo.location}</span>
            </div>
            <p class="text-foreground leading-relaxed">${personalInfo.bio}</p>
            <div class="pt-4 border-t border-border">
              <p class="text-sm text-muted-foreground font-mono">
                <span class="syntax-keyword">export</span>
                <span class="syntax-keyword"> default</span>
                <span class="syntax-function"> manavKaneria</span>;
              </p>
            </div>
          </div>
        </div>

        <!-- Education -->
        <div class="space-y-4">
          <div class="flex items-center gap-2 mb-6">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-primary">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
              <path d="M6 12v5c3 3 9 3 12 0v-5"/>
            </svg>
            <h3 class="font-mono text-lg">
              <span class="syntax-variable">education</span>
              <span class="syntax-operator">[]</span>
            </h3>
          </div>

          ${education
            .map(
              (edu, index) => `
            <div class="relative pl-6 border-l-2 border-border hover:border-primary transition-colors group slide-up" style="animation-delay: ${0.4 + index * 0.1}s;">
              <div class="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-card border-2 border-border group-hover:border-primary transition-colors"></div>
              <div class="bg-card p-4 rounded-lg border border-border group-hover:border-primary/30 transition-colors">
                <div class="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <h4 class="font-semibold text-foreground">${edu.institution}</h4>
                    <p class="text-sm text-muted-foreground">${edu.degree}</p>
                  </div>
                  ${edu.current ? '<span class="px-2 py-1 bg-primary/10 text-primary text-xs font-mono rounded">current</span>' : ""}
                </div>
                <p class="text-xs text-muted-foreground mt-2 font-mono">${edu.period}</p>
                ${edu.gpa ? `<p class="text-xs syntax-number mt-1 font-mono">GPA: ${edu.gpa}</p>` : ""}
              </div>
            </div>
          `,
            )
            .join("")}
        </div>
      </div>
    </div>
  `;

  return section;
}

export function createFeaturedProjectsSection() {
  const section = document.createElement("section");
  section.className = "section bg-card/30";

  const featuredProjects = projects.filter((p) => p.featured);
  const categoryIcons = {
    desktop: "💻",
    fullstack: "🚀",
    ml: "🤖",
    frontend: "🎨",
  };

  section.innerHTML = `
    <div class="container max-w-6xl">
      <div class="section-header mb-16">
        <div class="section-divider"></div>
        <h2 class="section-title font-mono">
          <span class="syntax-comment">// </span>
          <span class="syntax-variable">featured</span>
          <span class="syntax-operator">.</span>
          <span class="syntax-function">projects</span>
          <span class="syntax-operator">()</span>
        </h2>
        <div class="section-divider"></div>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        ${featuredProjects
          .map(
            (project, index) => `
          <div class="project-card fade-in" style="animation-delay: ${index * 0.1}s;">
            <div class="project-card-header">
              <div class="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-primary">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
                </svg>
                <span class="text-xs font-mono text-muted-foreground">
                  ${categoryIcons[project.category]} ${project.category}
                </span>
              </div>
              <div class="flex items-center gap-2">
                ${
                  project.github
                    ? `
                  <a href="${project.github}" target="_blank" rel="noopener noreferrer" 
                     class="p-1.5 text-muted-foreground hover:text-primary transition-colors" 
                     aria-label="View on GitHub">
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
            <div class="project-card-body">
              <h3 class="project-card-title">${project.name}</h3>
              <p class="project-card-description">${project.description}</p>
              <ul class="project-highlights">
                ${project.highlights
                  .slice(0, 2)
                  .map(
                    (highlight) => `
                  <li class="project-highlight">
                    <span>${highlight}</span>
                  </li>
                `,
                  )
                  .join("")}
              </ul>
              <div class="project-tech">
                ${project.tech
                  .map(
                    (tech) => `
                  <span class="tech-badge">${tech}</span>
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

      <div class="mt-12 text-center fade-in" style="animation-delay: 0.5s;">
        <a href="projects.html" class="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 border border-primary/20 rounded-lg font-mono text-sm text-primary hover:bg-primary/20 transition-colors">
          <span>view.allProjects()</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </a>
      </div>
    </div>
  `;

  return section;
}

export function createContactSection() {
  const section = document.createElement("section");
  section.id = "contact";
  section.className = "section";

  section.innerHTML = `
    <div class="container max-w-4xl">
      <div class="section-header mb-16 text-center">
        <div class="flex items-center gap-4 mb-4 justify-center">
          <div class="h-px w-16" style="background: linear-gradient(to right, transparent, var(--border));"></div>
          <h2 class="section-title font-mono">
            <span class="syntax-comment">// </span>
            <span class="syntax-function">getInTouch</span>
            <span class="syntax-operator">()</span>
          </h2>
          <div class="h-px w-16" style="background: linear-gradient(to left, transparent, var(--border));"></div>
        </div>
        <p class="text-muted-foreground max-w-md mx-auto">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open!
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-8">
        <!-- Contact Info -->
        <div class="code-block fade-in" style="animation-delay: 0.2s;">
          <div class="code-header">
            <span>contact.json</span>
          </div>
          <div class="p-6 font-mono text-sm space-y-2">
            <p class="text-muted-foreground">{</p>
            <div class="pl-4 space-y-2">
              <div class="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-primary">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <span class="syntax-variable">"email"</span>
                <span class="syntax-operator">:</span>
                <a href="mailto:${personalInfo.email}" class="syntax-string hover:underline">
                  "${personalInfo.email}"
                </a>
              </div>
              <div class="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-primary">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <span class="syntax-variable">"phone"</span>
                <span class="syntax-operator">:</span>
                <span class="syntax-string">"${personalInfo.phone}"</span>
              </div>
              <div class="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-primary">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span class="syntax-variable">"location"</span>
                <span class="syntax-operator">:</span>
                <span class="syntax-string">"${personalInfo.location}"</span>
              </div>
            </div>
            <p class="text-muted-foreground">}</p>
          </div>
        <!-- Social CTA -->
        <div class="flex gap-4 mt-6 fade-in justify-center" style="animation-delay: 0.4s;">
          <a href="${personalInfo.linkedin}" target="_blank" rel="noopener noreferrer" 
            class="flex-1 py-3 px-4 bg-secondary border border-border rounded-lg font-mono text-sm text-center hover:border-primary/50 hover:bg-secondary/80 transition-colors">
            LinkedIn →
          </a>
          <a href="${personalInfo.github}" target="_blank" rel="noopener noreferrer" 
            class="flex-1 py-3 px-4 bg-secondary border border-border rounded-lg font-mono text-sm text-center hover:border-primary/50 hover:bg-secondary/80 transition-colors">
            GitHub →
          </a>
        </div>
        </div>

        <!-- Contact Form -->
        <div class="fade-in" style="animation-delay: 0.3s;">
          <form id="contact-form" class="space-y-4">
            <div>
              <label class="block text-sm font-mono text-muted-foreground mb-2">
                <span class="syntax-keyword">const</span>
                <span class="syntax-variable"> name</span> =
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder='"Your Name"'
                class="w-full px-4 py-3 bg-card border border-border rounded-lg font-mono text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <div>
              <label class="block text-sm font-mono text-muted-foreground mb-2">
                <span class="syntax-keyword">const</span>
                <span class="syntax-variable"> email</span> =
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder='"your@email.com"'
                class="w-full px-4 py-3 bg-card border border-border rounded-lg font-mono text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <div>
              <label class="block text-sm font-mono text-muted-foreground mb-2">
                <span class="syntax-keyword">const</span>
                <span class="syntax-variable"> message</span> =
              </label>
              <textarea
                name="message"
                required
                rows="4"
                placeholder='"Your message..."'
                class="w-full px-4 py-3 bg-card border border-border rounded-lg font-mono text-sm focus:outline-none focus:border-primary transition-colors resize-none"
              ></textarea>
            </div>
            <button
              type="submit"
              class="w-full py-3 px-6 bg-primary text-primary-foreground rounded-lg font-mono text-sm flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
              <span>sendMessage()</span>
            </button>
          </form>
        </div>
      </div>


    </div>
  `;

  // Form submission handler
  const form = section.querySelector("#contact-form");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    const originalText = button.innerHTML;

    button.disabled = true;
    button.innerHTML = "<span>sending...</span>";

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    button.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg><span>message.sent()</span>';

    setTimeout(() => {
      button.disabled = false;
      button.innerHTML = originalText;
      form.reset();
    }, 3000);
  });

  return section;
}
