// Hero Info Boxes Component - Vanilla ES6+

import { personalInfo, skills } from "../data/portfolio.js";

export function createHeroInfoBoxes() {
  const container = document.createElement("div");
  container.className = "hero-info-container";

  // Combine all skills for display
  const allSkills = [
    ...skills.languages,
    ...skills.frameworks,
    ...skills.cloud,
    ...skills.databases,
    ...skills.tools,
  ];

  container.innerHTML = `
    <div class="hero-info-wrapper">
      <!-- Welcome Message Section -->
      <div class="hero-info-section hero-welcome">
        <div class="hero-section-header">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-primary">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
          </svg>
          <h3 class="hero-section-title">Welcome</h3>
        </div>
        <div class="hero-section-content">
          <p class="hero-welcome-text">
            Welcome to my portfolio! I'm a Full-Stack Software Developer passionate about building scalable solutions.
          </p>
        </div>
      </div>

      <!-- Location Section -->
      <div class="hero-info-section hero-location">
        <div class="hero-section-header">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-primary">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          <h3 class="hero-section-title">Location</h3>
        </div>
        <div class="hero-section-content">
          <p class="hero-location-text">${personalInfo.location}</p>
        </div>
      </div>

      <!-- Skills Section -->
      <div class="hero-info-section hero-skills">
        <div class="hero-section-header">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-primary">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
          </svg>
          <h3 class="hero-section-title">Skills</h3>
        </div>
        <div class="hero-section-content">
          <div class="hero-skills-grid">
            ${allSkills
              .map(
                (skill) => `
              <div class="hero-skill-badge">
                <span>${skill}</span>
              </div>
            `,
              )
              .join("")}
          </div>
        </div>
      </div>
    </div>
  `;

  return container;
}
