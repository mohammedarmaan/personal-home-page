// Footer Component - Vanilla ES6+

import { personalInfo } from '../data/portfolio.js';

export function createFooter() {
  const footer = document.createElement('footer');
  footer.className = 'footer';

  footer.innerHTML = `
    <div class="container">
      <div class="footer-content">
        <div class="footer-grid">
          <!-- Brand -->
          <div class="space-y-4">
            <div class="flex items-center gap-2">
              <svg class="w-5 h-5 text-primary" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5"/>
              </svg>
              <span class="font-mono text-lg">
                <span class="text-muted-foreground">~/</span>
                <span class="text-primary">manav</span>
              </span>
            </div>
            <p class="text-sm text-muted-foreground font-mono">
              <span class="syntax-comment">// Building scalable solutions</span>
            </p>
          </div>

          <!-- Quick Links -->
          <div class="space-y-4">
            <h4 class="font-mono text-sm text-muted-foreground">
              <span class="syntax-keyword">const</span>
              <span class="syntax-variable"> quickLinks</span>
              <span class="syntax-operator"> =</span> [
            </h4>
            <nav class="space-y-2 pl-4 font-mono text-sm">
              <a href="#about" class="block text-foreground hover:text-primary transition-colors">
                <span class="syntax-string">"About"</span>,
              </a>
              <a href="projects.html" class="block text-foreground hover:text-primary transition-colors">
                <span class="syntax-string">"Projects"</span>,
              </a>
              <a href="experience.html" class="block text-foreground hover:text-primary transition-colors">
                <span class="syntax-string">"Experience"</span>
              </a>
            </nav>
            <p class="font-mono text-sm text-muted-foreground">];</p>
          </div>

          <!-- Contact -->
          <div class="space-y-4">
            <h4 class="font-mono text-sm text-muted-foreground">
              <span class="syntax-keyword">const</span>
              <span class="syntax-variable"> contact</span>
              <span class="syntax-operator"> =</span> {
            </h4>
            <div class="pl-4 font-mono text-sm space-y-1">
              <p>
                <span class="syntax-variable">email</span>:
                <a href="mailto:${personalInfo.email}" class="syntax-string hover:text-primary transition-colors">
                  "${personalInfo.email}"
                </a>,
              </p>
              <p>
                <span class="syntax-variable">location</span>:
                <span class="syntax-string">"${personalInfo.location}"</span>
              </p>
            </div>
            <p class="font-mono text-sm text-muted-foreground">};</p>
          </div>
        </div>

        <!-- Bottom bar -->
        <div class="footer-bottom">
          <button class="flex items-center gap-2 px-4 py-2 text-sm font-mono text-muted-foreground hover:text-primary transition-colors border border-border rounded-md hover:border-primary/50" id="scroll-to-top">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="19" x2="12" y2="5"/>
              <polyline points="5 12 12 5 19 12"/>
            </svg>
            <span>scroll.toTop()</span>
          </button>
        </div>
      </div>
    </div>
  `;

  // Scroll to top functionality
  const scrollBtn = footer.querySelector('#scroll-to-top');
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  return footer;
}
