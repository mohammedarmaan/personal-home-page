// Main Entry Point - ES6 Modules

import { createNavbar } from './components/navbar.js';
import { createFooter } from './components/footer.js';
import { createTerminal } from './components/terminal.js';
import {
  createAboutSection,
  createFeaturedProjectsSection,
  createContactSection,
} from './components/sections.js';
import { createSkillConstellation } from './components/skill-constellation.js';

// Initialize app
function init() {
  const app = document.getElementById('app');
  if (!app) return;

  // Insert navbar
  const navbar = createNavbar();
  app.insertBefore(navbar, app.firstChild);

  // Insert footer
  const footer = createFooter();
  app.appendChild(footer);

  // Initialize homepage sections
  const currentPath = window.location.pathname;
  if (
    currentPath.endsWith('/') ||
    currentPath.endsWith('index.html') ||
    currentPath.endsWith('/index.html')
  ) {
    // Terminal
    const terminalContainer = document.getElementById('terminal-container');
    if (terminalContainer) {
      const terminal = createTerminal();
      terminalContainer.appendChild(terminal);
    }

    // About section
    const aboutSection = document.getElementById('about-section');
    if (aboutSection) {
      const about = createAboutSection();
      aboutSection.parentNode.replaceChild(about, aboutSection);
    }

    // Skill constellation
    const skillSection = document.getElementById('skill-constellation-section');
    if (skillSection) {
      const skills = createSkillConstellation();
      skillSection.parentNode.replaceChild(skills, skillSection);
    }

    // Featured projects
    const projectsSection = document.getElementById(
      'featured-projects-section',
    );
    if (projectsSection) {
      const projects = createFeaturedProjectsSection();
      projectsSection.parentNode.replaceChild(projects, projectsSection);
    }

    // Contact section
    const contactSection = document.getElementById('contact-section');
    if (contactSection) {
      const contact = createContactSection();
      contactSection.parentNode.replaceChild(contact, contactSection);
    }

    // Scroll to about
    const scrollToAbout = document.getElementById('scroll-to-about');
    if (scrollToAbout) {
      scrollToAbout.addEventListener('click', () => {
        const about = document.getElementById('about');
        if (about) {
          about.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }
}

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
