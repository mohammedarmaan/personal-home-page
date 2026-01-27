# Portfolio Website Design Document
## Manav Kaneria - Full-Stack Software Developer

**Course:** Web Development  
**Institution:** Northeastern University - Khoury College of Computer Sciences  
**Date:** January 2026  
**Version:** 1.0

---

## Table of Contents

1. [Project Description](#project-description)
2. [User Personas](#user-personas)
3. [User Stories](#user-stories)
4. [Design Mockups](#design-mockups)
5. [Technical Architecture](#technical-architecture)

---

## 1. Project Description

### 1.1 Overview

A professional portfolio website showcasing my software development experience, technical skills, and project work. The site serves as a digital resume and professional presence for potential employers, recruiters, and collaborators.

### 1.2 Project Goals

- **Primary Goal:** Present my professional profile to potential employers and recruiters
- **Secondary Goal:** Showcase technical projects with detailed descriptions and technologies used
- **Tertiary Goal:** Demonstrate modern web development skills using vanilla HTML5, CSS3, and ES6+

### 1.3 Key Features

- **Responsive Design:** Mobile-first approach ensuring compatibility across all devices
- **Interactive Components:**
  - Terminal-style command interface showcasing personality
  - Interactive skill constellation with hover effects
  - Smooth scroll animations and transitions
- **Multiple Pages:**
  - Homepage with hero section and featured projects
  - Dedicated Projects page with filtering by category
  - Experience page with timeline visualization
  - Skills page with categorized technical expertise
- **Professional Theme:** VS Code Dark theme for developer aesthetic
- **Performance:** Fast loading with no external dependencies

### 1.4 Target Audience

- Software engineering recruiters
- Hiring managers at tech companies
- Fellow developers and potential collaborators
- Prospective co-op/internship employers

### 1.5 Technology Stack

- **Frontend:** Vanilla HTML5, CSS3, JavaScript ES6+
- **Architecture:** Modular ES6 modules for component reusability
- **Styling:** Custom CSS with CSS Grid and Flexbox
- **No Dependencies:** Pure vanilla implementation with no frameworks

---

## 2. User Personas

### Persona 1: The Tech Recruiter

**Name:** Sarah Martinez  
**Age:** 32  
**Role:** Technical Recruiter at Fortune 500 Tech Company  
**Location:** San Francisco, CA

#### Background

- 8 years of experience recruiting for software engineering positions
- Reviews 50-100 portfolios per week
- Has limited technical background but understands basic programming concepts
- Time-constrained, typically spends 2-3 minutes per portfolio

#### Goals

- Quickly assess candidate's technical skills
- Verify work experience and education
- Find contact information easily
- Determine if candidate matches job requirements

#### Frustrations

- Portfolios that take too long to load
- Unclear presentation of skills and experience
- Difficult navigation
- Missing contact information

#### User Journey

1. Lands on homepage via LinkedIn
2. Scans hero section for name and title
3. Scrolls to view featured projects
4. Clicks to experience page to verify work history
5. Checks skills section for specific technologies
6. Finds contact info and reaches out via email

#### Quote

> "I need to see everything at a glance - skills, experience, and projects. If I can't find it in 2 minutes, I move on."

---

### Persona 2: The Hiring Manager

**Name:** David Chen  
**Age:** 38  
**Role:** Engineering Manager at Growing Startup  
**Location:** Boston, MA

#### Background

- 12 years of software development experience
- Currently manages a team of 8 developers
- Looking for mid-level full-stack developers
- Values problem-solving ability and code quality

#### Goals

- Evaluate technical depth through project descriptions
- Assess code quality and architecture decisions
- Understand problem-solving approach
- Verify hands-on experience with specific technologies

#### Frustrations

- Portfolios that only list technologies without context
- No links to GitHub or live projects
- Overly generic project descriptions
- Lack of technical details or challenges solved

#### User Journey

1. Receives portfolio link from recruiter
2. Reviews homepage and reads bio
3. Goes directly to Projects page
4. Reads detailed project descriptions and technical highlights
5. Clicks GitHub links to review actual code
6. Checks Experience page for work history details
7. Schedules technical interview

#### Quote

> "I want to see real projects with real challenges. Show me what problems you solved and how you solved them."

---

### Persona 3: The Fellow Developer

**Name:** Emily Rodriguez  
**Age:** 26  
**Role:** Junior Full-Stack Developer  
**Location:** Remote

#### Background

- 2 years of professional experience
- Active in developer communities
- Looking for collaboration opportunities
- Interested in learning from others' projects

#### Goals

- Get inspired by project implementations
- Learn new technologies and patterns
- Connect with developers with similar interests
- Find potential collaboration opportunities

#### Frustrations

- Portfolios that don't showcase actual code
- Missing technical details about implementation
- No way to connect or reach out
- Portfolios that are just résumés

#### User Journey

1. Discovers portfolio through developer community
2. Explores interactive features (terminal, skill constellation)
3. Deep dives into specific projects
4. Checks tech stack for each project
5. Clicks GitHub to see code implementation
6. Connects via LinkedIn or email

#### Quote

> "I love seeing how other developers structure their code and solve problems. It's the best way to learn."

---

## 3. User Stories

### Epic 1: Initial Portfolio Visit

#### User Story 1.1

**As a** recruiter visiting for the first time,  
**I want to** immediately understand who this person is and what they do,  
**So that** I can quickly determine if they match the role I'm hiring for.

**Acceptance Criteria:**
- Name and title visible above the fold
- Professional tagline describing specialization
- Location clearly displayed
- Current status (available for opportunities) indicated

---

#### User Story 1.2

**As a** hiring manager,  
**I want to** see a quick summary of key skills and years of experience,  
**So that** I can assess basic qualifications before diving deeper.

**Acceptance Criteria:**
- Terminal component displays stats (years coding, projects built, etc.)
- Core competencies highlighted in hero section
- Featured projects visible on homepage

---

### Epic 2: Exploring Technical Skills

#### User Story 2.1

**As a** technical recruiter,  
**I want to** see all technical skills organized by category,  
**So that** I can match them against job requirements.

**Acceptance Criteria:**
- Skills page with categories: Languages, Frameworks, Cloud, Databases, Tools
- Visual representation of skill relationships (constellation)
- Clear indication of proficiency levels or experience

---

### Epic 3: Reviewing Project Portfolio

#### User Story 3.1

**As a** potential employer,  
**I want to** see detailed descriptions of projects with technical highlights,  
**So that** I can understand the complexity and quality of work.

**Acceptance Criteria:**
- Projects page with filtering by category (Desktop, Full-stack, ML, Frontend)
- Each project shows: description, tech stack, key highlights, GitHub link
- Visual hierarchy showing featured projects
- Clear problem statements and solutions

---

#### User Story 3.2

**As a** fellow developer,  
**I want to** access the source code of interesting projects,  
**So that** I can learn from the implementation.

**Acceptance Criteria:**
- GitHub links prominently displayed on each project
- Code organized and documented
- README files in repositories
- Clear architecture decisions explained

---

### Epic 4: Making Contact

#### User Story 4.1

**As a** recruiter,  
**I want to** easily find contact information and social profiles,  
**So that** I can reach out for opportunities.

**Acceptance Criteria:**
- Contact information in navigation header
- Dedicated contact section with email, phone, location
- Social media links (LinkedIn, GitHub)
- Contact form for direct messages

---

## 4. Design Mockups

### 4.1 Visual Design System

#### Color Palette (VS Code Dark Theme)

| Element | Color | Hex Code |
|---------|-------|----------|
| Background | Dark gray-blue | `#1a1d23` |
| Foreground | Light gray | `#d4d4d4` |
| Primary Accent | Bright blue | `#3794ff` |
| Secondary Accent | Purple | `#b46cc5` |

**Syntax Highlighting:**

| Element | Color | Hex Code |
|---------|-------|----------|
| Keyword | Purple | `#b46cc5` |
| String | Green | `#89ca78` |
| Function | Yellow | `#dcdcaa` |
| Variable | Blue | `#3794ff` |
| Comment | Muted gray | `#6a737d` |

#### Typography

- **Primary Font:** Inter (Body text, headings)
- **Monospace Font:** Fira Code (Code blocks, technical elements)

**Heading Sizes:**
- h1: 2.5rem - 4.5rem (responsive)
- h2: 2rem
- h3: 1.5rem
- Body: 1rem
- Small: 0.875rem

#### Spacing System

| Size | Value |
|------|-------|
| xs | 0.25rem (4px) |
| sm | 0.5rem (8px) |
| md | 1rem (16px) |
| lg | 1.5rem (24px) |
| xl | 2rem (32px) |
| 2xl | 3rem (48px) |
| 3xl | 4rem (64px) |

### 4.2 Homepage Layout

```
┌─────────────────────────────────────────────────┐
│  [Logo] ~/manav     [~] [./projects] [./exp]   │ ← Fixed Navigation
│                                     [Icons]      │
└─────────────────────────────────────────────────┘

            ┌───────────────────────┐
            │ 🌟 Available for work │ ← Badge
            └───────────────────────┘

                 Manav Kaneria
            ══════════════════════════ ← Gradient line

     const role = "Full-Stack Software Developer"


        ┌────────────────────────────────┐
        │ manav@portfolio:~              │
        │ ─────────────────────────────  │
        │ $ manav --init                 │ ← Terminal Component
        │ > Loading profile...           │
        │ > Role: Full-Stack Developer   │
        │ > Focus: Backend & Cloud       │
        │                                │
        │ $ █                            │
        └────────────────────────────────┘

                    ↓ scroll.down()


        ─────── // about("me") ───────

    ┌──────────────────┐  ┌──────────────────┐
    │  bio.md          │  │  📍 Boston, MA   │
    │  ───────────     │  │  ──────────────  │
    │                  │  │  🎓 MS CS        │ ← About Section
    │  [Bio text...]   │  │  Northeastern U  │
    │                  │  │                  │
    └──────────────────┘  └──────────────────┘


        ──── // skills.constellation() ────

            [Interactive Skill Network Graph]
              Languages  Frameworks  Cloud
                  ●────●────●────●
                 ╱│╲  ╱│╲  ╱│╲  ╱│╲  ← Skill Constellation
                ●─●─●●─●─●●─●─●●─●─●
                   Databases    Tools


        ──── // featured.projects() ────

    ┌──────────┐  ┌──────────┐  ┌──────────┐
    │ 💻 Desktop│  │ 🚀 Fullstack│  │ 🤖 ML   │
    │ ─────────│  │ ──────────│  │ ─────────│
    │ Calendar │  │ Accounting│  │ Lane     │ ← Project Cards
    │ Clone    │  │ SaaS      │  │ Detection│
    │          │  │           │  │          │
    │ [Tech]   │  │ [Tech]    │  │ [Tech]   │
    └──────────┘  └──────────┘  └──────────┘

                view.allProjects() →


        ───── // getInTouch() ─────

    ┌──────────────────┐  ┌──────────────────┐
    │  contact.json    │  │  Name:  [____]   │
    │  ───────────     │  │  Email: [____]   │ ← Contact Section
    │  📧 email@...    │  │  Message:        │
    │  📱 +1 (857)...  │  │  [__________]    │
    │  📍 Boston, MA   │  │  [sendMessage()] │
    └──────────────────┘  └──────────────────┘


┌─────────────────────────────────────────────────┐
│  ~/manav         Quick Links    Contact         │
│               [scroll.toTop()]│                  ← Footer
└─────────────────────────────────────────────────┘
```

### 4.3 Projects Page Layout

```
┌─────────────────────────────────────────────────┐
│              📂 Projects                        │
│  // A collection of my work                     │
└─────────────────────────────────────────────────┘

    git checkout: [🌟 all] [💻 desktop] [🚀 fullstack] [🤖 ml]
                    ↑ Active filter


    │  ← Timeline line
    ●──┬─────────────────────────────────────┐
       │ commit: calendar7                   │
       │ 💻 desktop          [GitHub] [→]   │
       │ ───────────────────────────────────│
       │ 📁 Google Calendar Clone            │ ← Project Card
       │                                     │
       │ [Description...]                    │
       │ + Scalable event data model         │
       │ + Recurring events support          │
       │                                     │
       │ [Java] [Swing] [SQLite]            │
       └─────────────────────────────────────┘
    │
    ●──┬─────────────────────────────────────┐
       │ commit: account2                    │
       │ 🚀 fullstack       [GitHub] [→]    │
       │ ───────────────────────────────────│
       │ 📁 Business Accounting SaaS         │
       │                                     │
       │ [Description...]                    │
       │                                     │
       │ [Node.js] [Vue.js] [MongoDB]       │
       └─────────────────────────────────────┘
    │
    ●──┬─────────────────────────────────────┐
       │ [More projects...]                  │
       └─────────────────────────────────────┘
    │
    ╵
```

### 4.4 Experience Page Layout

```
┌─────────────────────────────────────────────────┐
│              📍 Experience                      │
│  // My professional journey                     │
└─────────────────────────────────────────────────┘


    💼 const workExperience = [

    │  ← Timeline line
    ●──┬─────────────────────────────────────┐
       │ Software Developer                  │
       │ Alian Software              full-time│ ← Experience Card
       │ ───────────────────────────────────│
       │ 📅 May 2024 – July 2025            │
       │ 📍 India                           │
       │                                     │
       │ ▸ Developed Alian Hub SaaS...      │
       │   → improved response time ~20%    │
       │   [Node.js] [Express] [MongoDB]    │
       │                                     │
       │ ▸ Engineered server-side optim...  │
       │   → reduced load time by 2.1s      │
       │   [Caching] [Performance]          │
       └─────────────────────────────────────┘
    │
    ●──┬─────────────────────────────────────┐
       │ Backend Developer Intern            │
       │ Varahi Softech          internship │
       │ ───────────────────────────────────│
       │ [Details...]                        │
       └─────────────────────────────────────┘
    │
    ●
    
    ];


    🎓 const education = [

    ┌──────────────────┐  ┌──────────────────┐
    │ Northeastern U   │  │ CVM University   │
    │ MS in CS         │  │ BE in CS         │ ← Education Cards
    │ 2025-2027 ●      │  │ 2020-2024        │
    │ Boston, MA       │  │ GPA: 3.84        │
    └──────────────────┘  └──────────────────┘

    ];
```

### 4.5 Mobile Responsive Layout

```
┌─────────────────┐
│ ☰  ~/manav  [=] │ ← Hamburger menu
└─────────────────┘

    Manav Kaneria
    ═════════════
    
const role = "Dev"


┌─────────────────┐
│ manav@port:~    │
│ ───────────────│
│ $ manav --init  │ ← Terminal
│ > Loading...    │
│ $ █             │
└─────────────────┘

// about("me")
───────────────────

┌─────────────────┐
│  bio.md         │
│  ───────────── │
│                 │ ← Stacked cards
│  [Bio...]       │
│                 │
└─────────────────┘

┌─────────────────┐
│  📍 Boston     │
│  🎓 MS CS      │
│  Northeastern  │
└─────────────────┘

[Skills section...]

[Projects section...]

[Contact section...]
```

### 4.6 Interactive Elements

#### Terminal Component Interaction

**State 1 (Initial):** Static display with blinking cursor  
**State 2 (Hover):** Border glow effect, cursor animation speeds up

#### Skill Constellation Interaction

**State 1 (Default):** All nodes visible with subtle connections  
**State 2 (Hover on Node):** Connected nodes highlighted, label appears, lines glow

#### Project Card Interaction

**State 1 (Default):** Subtle border, normal shadow  
**State 2 (Hover):** Glowing blue border, elevated shadow, title color change, slight lift transform

### 4.7 Animation Specifications

- **Scroll Animations:**
  - Fade In: opacity 0 → 1 over 0.6s
  - Slide Up: translateY(20px) → translateY(0) over 0.6s
  - Stagger Delay: 0.1s between elements

- **Hover Transitions:**
  - Color changes: 0.2s ease
  - Transform: 0.3s ease
  - Shadow: 0.3s ease

- **Loading States:**
  - Skeleton screens for dynamic content
  - Smooth transitions between states

---

## 5. Technical Architecture

### 5.1 File Structure

```bash
portfolio/
├── index.html              # Homepage
├── projects.html           # Projects listing
├── experience.html         # Work history
├── skills.html            # Technical skills (AI-generated)
├── css/
│   └── main.css           # All styles (single file)
├── js/
│   ├── main.js            # Entry point
│   ├── components/
│   │   ├── navbar.js      # Navigation component
│   │   ├── footer.js      # Footer component
│   │   ├── sections.js    # About/Projects/Contact sections
│   │   ├── terminal.js    # Terminal component
│   │   └── skill-constellation.js  # Interactive skills viz
│   ├── data/
│   │   └── portfolio.js   # All content data
│   └── pages/
│       ├── experience.js  # Experience page logic
│       ├── projects.js    # Projects page logic
│       └── skills.js      # Skills page logic
└── public/
    ├── favicon.ico
    ├── robots.txt
    └── placeholder.svg
```

### 5.2 Component Architecture

```javascript
// ES6 Module Pattern
export function createComponent() {
  const element = document.createElement('div');
  element.className = 'component';
  element.innerHTML = `...`;
  
  // Add event listeners
  element.querySelector('.button')
    .addEventListener('click', handleClick);
  
  return element;
}

// Used in main.js:
import { createComponent } from './components/component.js';
const comp = createComponent();
document.getElementById('root').appendChild(comp);
```

### 5.3 Data Management

```javascript
// Centralized data in portfolio.js
export const personalInfo = { name, email, phone, ... };
export const education = [...];
export const skills = { 
  languages: [...], 
  frameworks: [...] 
};
export const projects = [...];
export const experience = [...];

// Imported where needed
import { projects } from '../data/portfolio.js';
```

### 5.4 Responsive Strategy

```css
/* Mobile First Approach */
/* Base styles for mobile */
.container { padding: 1rem; }

/* Tablet */
@media (min-width: 768px) {
  .container { padding: 2rem; }
  .grid { grid-template-columns: repeat(2, 1fr); }
}

/* Desktop */
@media (min-width: 1024px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}
```

### 5.5 Performance Optimizations

- No external dependencies (zero HTTP requests for libraries)
- Inline SVG icons (no image requests)
- CSS animations (hardware accelerated)
- Lazy loading for off-screen content
- Minified CSS and JS in production
- Semantic HTML for better parsing

### 5.6 Accessibility Features

- Semantic HTML5 tags (`<nav>`, `<main>`, `<section>`, `<footer>`)
- ARIA labels on interactive elements
- Keyboard navigation support
- Sufficient color contrast ratios (WCAG AA compliant)
- Focus indicators on all interactive elements
- Alt text on all images/icons

---

## Design Document Conclusion

This portfolio website successfully balances professional presentation with technical demonstration. The VS Code-inspired dark theme appeals to the target audience of technical recruiters and developers while maintaining excellent readability and usability.

The modular architecture using ES6 modules demonstrates modern JavaScript best practices, while the vanilla implementation (no frameworks) showcases fundamental web development skills. The responsive design ensures accessibility across all devices, critical for reaching users who may view the portfolio on mobile devices.

**Key differentiators include:**
- Interactive terminal component that showcases personality
- Skill constellation visualization for unique presentation
- Attention to micro-interactions creating polished UX
- Clean, organized code structure following best practices
- Performance-optimized with no external dependencies

The design successfully addresses the needs of all three user personas:
- **Recruiters** can quickly scan qualifications and contact info
- **Hiring Managers** can evaluate technical depth and problem-solving
- **Fellow Developers** can explore implementations and connect

---

**Document Version:** 1.0  
**Last Updated:** January 26, 2026  
**Author:** Manav Kaneria  
**Course:** Web Development  
**Institution:** Northeastern University - Khoury College of Computer Sciences

---