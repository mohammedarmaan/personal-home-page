// Navbar Component - Vanilla ES6+

import { personalInfo } from '../data/portfolio.js';

const navLinks = [
  { path: 'index.html', label: 'Home', icon: '~' },
  { path: 'projects.html', label: 'Projects', icon: './projects' },
  { path: 'experience.html', label: 'Experience', icon: './experience' },
];

export function createNavbar() {
  const navbar = document.createElement('nav');
  navbar.className = 'navbar';

  const currentPath = window.location.pathname;

  navbar.innerHTML = `
    <div class="container">
      <div class="navbar-content">
        <!-- Logo -->
        <a href="index.html" class="navbar-logo">
          <svg class="w-5 h-5 text-primary" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5"/>
          </svg>
          <span class="font-mono text-sm">
            <span class="text-muted-foreground">~/</span>
            <span class="text-primary">manav</span>
          </span>
        </a>

        <!-- Desktop Nav -->
        <div class="navbar-links">
          ${navLinks
            .map((link) => {
              const isActive =
                currentPath.endsWith(link.path) ||
                (currentPath.endsWith('/') && link.path === 'index.html') ||
                (currentPath.endsWith('/index.html') &&
                  link.path === 'index.html');
              return `
              <a href="${link.path}" class="nav-link ${isActive ? 'active' : ''}">
                ${link.icon}
              </a>
            `;
            })
            .join('')}
        </div>

        <!-- Social Links -->
        <div class="navbar-links">
          <a href="${personalInfo.github}" target="_blank" rel="noopener noreferrer" 
             class="p-2 text-muted-foreground hover:text-primary transition-colors" 
             aria-label="GitHub">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
            </svg>
          </a>
          <a href="${personalInfo.linkedin}" target="_blank" rel="noopener noreferrer" 
             class="p-2 text-muted-foreground hover:text-primary transition-colors" 
             aria-label="LinkedIn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>
          <a href="mailto:${personalInfo.email}" 
             class="p-2 text-muted-foreground hover:text-primary transition-colors" 
             aria-label="Email">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
          </a>
        </div>

        <!-- Mobile Menu Button -->
        <button class="mobile-menu-btn" aria-label="Toggle menu" id="mobile-menu-btn">
          <svg id="menu-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
          <svg id="close-icon" class="hidden" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div class="mobile-menu" id="mobile-menu">
      <div class="container">
        <div class="mobile-menu-content">
          ${navLinks
            .map((link) => {
              const isActive =
                currentPath.endsWith(link.path) ||
                (currentPath.endsWith('/') && link.path === 'index.html') ||
                (currentPath.endsWith('/index.html') &&
                  link.path === 'index.html');
              return `
              <a href="${link.path}" class="mobile-nav-link ${isActive ? 'active' : ''}">
                <span class="text-muted-foreground">$ cd </span>
                ${link.icon}
              </a>
            `;
            })
            .join('')}
          <div class="flex items-center gap-4 pt-4 border-t border-border mt-4">
            <a href="${personalInfo.github}" target="_blank" rel="noopener noreferrer" 
               class="p-2 text-muted-foreground hover:text-primary transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
              </svg>
            </a>
            <a href="${personalInfo.linkedin}" target="_blank" rel="noopener noreferrer" 
               class="p-2 text-muted-foreground hover:text-primary transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a href="mailto:${personalInfo.email}" 
               class="p-2 text-muted-foreground hover:text-primary transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  `;

  // Mobile menu toggle
  const menuBtn = navbar.querySelector('#mobile-menu-btn');
  const mobileMenu = navbar.querySelector('#mobile-menu');
  const menuIcon = navbar.querySelector('#menu-icon');
  const closeIcon = navbar.querySelector('#close-icon');

  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    menuIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
  });

  // Close mobile menu when clicking a link
  const mobileLinks = navbar.querySelectorAll('.mobile-nav-link');
  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuIcon.classList.remove('hidden');
      closeIcon.classList.add('hidden');
    });
  });

  return navbar;
}
