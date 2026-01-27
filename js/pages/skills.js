// Skills Page - ES6 Module (AI-generated page)

import { createNavbar } from '../components/navbar.js';
import { createFooter } from '../components/footer.js';
import { skills } from '../data/portfolio.js';

const skillCategories = {
  languages: {
    title: 'Programming Languages',
    icon: '💻',
    color: 'hsl(291, 47%, 60%)',
  },
  frameworks: {
    title: 'Frameworks & Libraries',
    icon: '⚡',
    color: 'hsl(48, 89%, 70%)',
  },
  cloud: {
    title: 'Cloud & DevOps',
    icon: '☁️',
    color: 'hsl(174, 62%, 55%)',
  },
  databases: {
    title: 'Databases',
    icon: '🗄️',
    color: 'hsl(95, 38%, 62%)',
  },
  tools: {
    title: 'Tools & Technologies',
    icon: '🛠️',
    color: 'hsl(29, 54%, 61%)',
  },
  practices: {
    title: 'Best Practices',
    icon: '📋',
    color: 'hsl(207, 90%, 61%)',
  },
  concepts: {
    title: 'Core Concepts',
    icon: '🧠',
    color: 'hsl(291, 47%, 60%)',
  },
};

function init() {
  const app = document.getElementById('app');
  if (!app) return;

  // Insert navbar and footer
  const navbar = createNavbar();
  app.insertBefore(navbar, app.firstChild);

  const footer = createFooter();
  app.appendChild(footer);

  // Render skills
  const container = document.getElementById('skills-container');
  if (container) {
    container.innerHTML = Object.entries(skills)
      .map(([category, items], index) => {
        const categoryInfo = skillCategories[category] || {
          title: category.charAt(0).toUpperCase() + category.slice(1),
          icon: '📦',
          color: 'hsl(207, 90%, 61%)',
        };

        return `
        <div class="skill-card bg-card border border-border rounded-lg p-6 hover:border-primary/30 transition-all fade-in" style="animation-delay: ${index * 0.1}s;">
          <div class="flex items-center gap-3 mb-4">
            <span class="text-2xl">${categoryInfo.icon}</span>
            <h2 class="text-lg font-semibold" style="color: ${categoryInfo.color};">
              ${categoryInfo.title}
            </h2>
          </div>
          <ul class="space-y-2">
            ${items
              .map(
                (item) => `
              <li class="flex items-center gap-2 text-sm">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: ${categoryInfo.color};">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
                <span class="text-foreground font-mono">${item}</span>
              </li>
            `,
              )
              .join('')}
          </ul>
        </div>
      `;
      })
      .join('');
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
