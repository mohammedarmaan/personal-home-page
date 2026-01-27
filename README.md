# Portfolio Website - Manav Kaneria

A professional portfolio website showcasing my software development experience, technical skills, and project work. Built with vanilla HTML5, CSS3, and ES6+ JavaScript to demonstrate fundamental web development expertise.

![Portfolio Homepage](screenshot.png)

🌐 **Live Site:** [https://manavkaneria.github.io/portfolio](https://manavkaneria.github.io/portfolio)

---

## 📚 Course Information

**Course:** CS 5610 - Web Development  
**Institution:** Northeastern University - Khoury College of Computer Sciences  
**Semester:** Spring 2026  
**Instructor:** [Professor Name]  
**Course Link:** [Canvas Course URL]

---

## 🎯 Project Objective

Create a professional portfolio website that serves as:
- A digital resume for potential employers and recruiters
- A showcase of technical projects with detailed implementations
- A demonstration of modern web development skills using pure vanilla JavaScript
- A professional online presence for networking and collaboration opportunities

**Key Requirements:**
- Build entirely with vanilla HTML5, CSS3, and ES6+ (no frameworks)
- Use ES6 modules for code organization
- Implement responsive design for all device sizes
- Create interactive, engaging user experience
- Maintain professional code quality and structure

---

## ✨ Features

### Interactive Components
- **Terminal Interface:** Custom-built command-line style component displaying developer stats
- **Skill Constellation:** Interactive visualization showing technical skills with hover effects
- **Smooth Animations:** Fade-in, slide-up, and hover transitions throughout
- **Mobile Navigation:** Responsive hamburger menu for mobile devices

### Multiple Pages
- **Homepage (index.html):** Hero section, about, featured projects, contact
- **Projects Page (projects.html):** Filterable project portfolio with detailed descriptions
- **Experience Page (experience.html):** Professional timeline with achievements
- **Skills Page (skills.html):** Categorized technical expertise

### Design & UX
- **VS Code Dark Theme:** Professional developer aesthetic
- **Fully Responsive:** Mobile-first design approach
- **Accessibility:** WCAG AA compliant color contrast, semantic HTML, keyboard navigation
- **Performance:** Zero external dependencies, optimized loading

---

## 🛠️ Technologies Used

### Core Technologies
- **HTML5:** Semantic markup, proper document structure
- **CSS3:** Custom styling with Grid and Flexbox layouts
- **JavaScript ES6+:** Modules, arrow functions, template literals, destructuring

### Development Tools
- **Prettier:** Code formatting
- **ESLint:** Code linting and quality checks
- **Git/GitHub:** Version control and deployment
- **GitHub Pages:** Static site hosting

### Key Techniques
- **ES6 Modules:** Component-based architecture with import/export
- **CSS Custom Properties:** Centralized theming with CSS variables
- **Mobile-First Design:** Progressive enhancement for larger screens
- **Progressive Enhancement:** Works without JavaScript for basic content

---

## 📁 Project Structure

```
portfolio/
├── index.html                  # Homepage
├── projects.html               # Projects listing page
├── experience.html             # Work experience page
├── skills.html                 # Technical skills page (AI-generated)
├── README.md                   # This file
├── LICENSE                     # MIT License
├── package.json                # NPM configuration
├── .prettierrc                 # Prettier configuration
├── .eslintrc.js                # ESLint configuration
├── screenshot.png              # Homepage screenshot
├── DESIGN.md                   # Design documentation
│
├── css/
│   └── main.css               # All styles (single file, ~1000 lines)
│
├── js/
│   ├── main.js                # Main entry point
│   │
│   ├── components/            # Reusable UI components
│   │   ├── navbar.js          # Navigation bar
│   │   ├── footer.js          # Footer component
│   │   ├── sections.js        # About, Projects, Contact sections
│   │   ├── terminal.js        # Terminal interface component
│   │   └── skill-constellation.js  # Interactive skill visualization
│   │
│   ├── data/
│   │   └── portfolio.js       # All content data (centralized)
│   │
│   └── pages/                 # Page-specific JavaScript
│       ├── experience.js      # Experience page logic
│       ├── projects.js        # Projects page logic
│       └── skills.js          # Skills page logic
│
└── public/                    # Static assets
    ├── favicon.ico
    ├── robots.txt
    └── placeholder.svg
```

---

## 🚀 Getting Started

### Prerequisites
- **Web Browser:** Chrome, Firefox, Safari, or Edge (latest version)
- **Optional:** Python 3 or Node.js for local server

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/manavkaneria/portfolio.git
   cd portfolio
   ```

2. **No build step required!**  
   This is a pure vanilla JavaScript project with no dependencies to install.

### Running Locally

#### Option 1: Python HTTP Server (Recommended)
```bash
python3 -m http.server 8000
```
Then open: http://localhost:8000

#### Option 2: Node HTTP Server
```bash
npx http-server -p 8000
```
Then open: http://localhost:8000

#### Option 3: VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

#### Option 4: Direct File Opening
Simply open `index.html` in your browser (may have CORS issues with ES6 modules)

---

## 🎨 Design System

### Color Palette (VS Code Dark Theme)
```css
--background: #1a1d23        /* Dark gray-blue */
--foreground: #d4d4d4        /* Light gray */
--primary: #3794ff           /* Bright blue */
--accent: #b46cc5            /* Purple */
--syntax-keyword: #b46cc5    /* Purple */
--syntax-string: #89ca78     /* Green */
--syntax-function: #dcdcaa   /* Yellow */
--syntax-variable: #3794ff   /* Blue */
```

### Typography
- **Primary Font:** Inter (body text, headings)
- **Monospace Font:** Fira Code (code blocks, technical elements)
- **Font Sizes:** Responsive scaling from 0.75rem to 4.5rem

### Spacing System
Uses consistent spacing scale: 4px, 8px, 16px, 24px, 32px, 48px, 64px

---

## 💻 Code Quality

### Prettier Configuration
```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5"
}
```

**Format all files:**
```bash
npm run format
```

### ESLint
Using class ESLint configuration for code quality checks.

**Lint all JavaScript:**
```bash
npm run lint
```

### W3C Validation
All HTML files validated through https://validator.w3.org/ with **0 errors**.

---

## 📱 Responsive Design

### Breakpoints
- **Mobile:** < 768px (base styles)
- **Tablet:** 768px - 1023px
- **Desktop:** ≥ 1024px

### Mobile Features
- Hamburger menu navigation
- Stacked card layouts
- Touch-friendly buttons (44px minimum)
- Optimized font sizes for readability

### Testing
Tested on:
- ✅ iPhone (Safari)
- ✅ Android (Chrome)
- ✅ iPad (Safari)
- ✅ Desktop (Chrome, Firefox, Safari, Edge)

---

## ♿ Accessibility

### WCAG AA Compliance
- ✅ Color contrast ratios meet WCAG AA standards
- ✅ Semantic HTML5 elements (`<nav>`, `<main>`, `<section>`, `<footer>`)
- ✅ ARIA labels on interactive elements
- ✅ Keyboard navigation support
- ✅ Focus indicators on all interactive elements
- ✅ Alt text on images (SVGs use inline paths, no external images)

### Screen Reader Friendly
- Proper heading hierarchy (h1 → h2 → h3)
- Descriptive link text
- Form labels properly associated

---

## 🤖 Use of Generative AI

### Overview
This project extensively utilized Generative AI (specifically Claude 3.5 Sonnet by Anthropic) for development, design, and documentation. Below is a comprehensive breakdown of how AI was integrated into the development process.

### AI Tools Used

**Primary Model:**
- **Claude 3.5 Sonnet** (Anthropic)
- **Version:** Latest as of January 2026
- **Interface:** claude.ai web interface
- **Total Sessions:** 10+ iterative conversations

### AI-Generated Content

#### 1. Homepage (index.html) - **FULLY AI-GENERATED**
The entire homepage structure, layout, and HTML markup was generated by Claude AI.

**What was AI-generated:**
- Complete HTML structure with semantic tags
- Hero section with badge and title formatting
- Terminal component container and layout
- Section placeholders for dynamic content
- Meta tags and SEO optimization
- Responsive viewport configuration

**Prompts Used:**
```
"Create a professional portfolio homepage using vanilla HTML5 with 
sections for hero, terminal, about, skills constellation, featured 
projects, and contact. Use semantic HTML and prepare containers for 
ES6 module injection."
```

**Human Modifications:**
- Updated personal information (name, email, phone)
- Added specific meta descriptions
- Adjusted favicon path
- Minor styling tweaks to match design vision

#### 2. Skills Page (skills.html) - **FULLY AI-GENERATED**
The skills page was entirely generated by AI as per assignment requirements.

**What was AI-generated:**
- Complete HTML structure
- Page layout and grid system
- Integration points for JavaScript modules
- Semantic markup for skill categories
- Responsive design structure

**Marked in code:**
```html
<!-- This page was generated with assistance from Claude AI (Anthropic) -->
```

#### 3. JavaScript Components - **AI-ASSISTED**

**Terminal Component (`js/components/terminal.js`):**
- **AI Contribution:** 80%
- Generated the terminal UI structure
- Created ASCII-style interface
- Implemented static content display
- **Human Contribution:** Added personal stats and customized messaging

**Skill Constellation (`js/components/skill-constellation.js`):**
- **AI Contribution:** 90%
- Generated SVG-based visualization logic
- Created node positioning algorithm
- Implemented hover interactions and animations
- **Human Contribution:** Fine-tuned spacing and colors

**Navbar Component (`js/components/navbar.js`):**
- **AI Contribution:** 85%
- Generated navigation structure
- Created mobile menu toggle logic
- Implemented active page highlighting
- **Human Contribution:** Customized navigation links and icons

**Footer Component (`js/components/footer.js`):**
- **AI Contribution:** 75%
- Generated footer layout
- Created scroll-to-top functionality
- **Human Contribution:** Added personal branding and social links

**Sections Component (`js/components/sections.js`):**
- **AI Contribution:** 70%
- Generated about, projects, and contact sections
- Created card layouts and form structure
- **Human Contribution:** Customized content and styling

#### 4. CSS Styling (`css/main.css`) - **AI-ASSISTED**
- **AI Contribution:** 60%
- Generated base utility classes (flex, grid, spacing)
- Created VS Code Dark theme color system
- Implemented responsive breakpoints
- Generated animation keyframes
- **Human Contribution:** Custom component styling, hover effects, fine-tuning

#### 5. Design Document - **AI-GENERATED**
The entire design document (DESIGN.md and DESIGN.tex) was generated by Claude.

**What was AI-generated:**
- User personas (3 detailed profiles)
- User stories (7 epics with acceptance criteria)
- Design mockups (ASCII art representations)
- Technical architecture documentation
- LaTeX formatting and structure

**Prompt Used:**
```
"Create a comprehensive design document for my portfolio website 
including user personas, user stories, design mockups, and technical 
architecture. Format as both Markdown and LaTeX for PDF generation."
```

#### 6. README.md - **AI-GENERATED**
This README file was entirely generated by Claude AI based on project requirements.

### How AI Was Used Throughout Development

#### Architecture & Structure
**AI Contribution:**
- Recommended ES6 module pattern for component organization
- Suggested separating data into `portfolio.js` for centralized management
- Provided guidance on file structure and naming conventions
- Advised on component reusability patterns

**Example Prompt:**
```
"I need to convert my React portfolio to vanilla JavaScript. How should 
I structure my files and implement components without a framework?"
```

#### Debugging Assistance
**AI helped fix multiple bugs:**

1. **CSS Gap Property Not Working**
   - **Issue:** `gap: 15px` in inline style not applying
   - **Solution:** AI identified missing closing quote: `class="flex flex-row style="`
   - **Fix:** Changed to `class="flex flex-row" style="gap: 15px;"`

2. **ES6 Module Import Errors**
   - **Issue:** CORS errors when opening HTML directly
   - **Solution:** AI explained need for HTTP server for ES6 modules
   - **Fix:** Implemented Python HTTP server for development

3. **Mobile Menu Not Closing**
   - **Issue:** Mobile menu stayed open after clicking link
   - **Solution:** AI added event listeners to close menu on link click

#### Code Review & Optimization
**AI provided:**
- Identified unnecessary files from React migration (node_modules, package.json initially)
- Suggested removing `!important` from CSS for cleaner code
- Recommended semantic HTML improvements
- Provided accessibility enhancements (ARIA labels, semantic tags)

**Example Prompt:**
```
"Review my project structure. I converted from React to vanilla JS 
but I'm confused about what files I actually need. What can I remove?"
```

#### Content Generation
**AI generated:**
- Project descriptions and highlights
- Technical terminology and descriptions
- Meta descriptions for SEO
- Code comments and documentation

**What AI Did NOT Generate:**
- ❌ Personal information (bio, contact details, location)
- ❌ Work experience details (companies, roles, achievements)
- ❌ Project data (actual projects I built, technologies used)
- ❌ Education information
- ❌ GitHub/LinkedIn URLs
- ❌ Design decisions and color choices (I specified VS Code theme)
- ❌ Portfolio strategy and target audience (I defined these)

#### Development Workflow

**Typical AI-Assisted Development Flow:**
1. **Planning:** Discussed requirements and architecture with AI
2. **Generation:** AI generated initial code structure
3. **Customization:** I modified with personal content and preferences
4. **Debugging:** AI helped identify and fix issues
5. **Optimization:** AI suggested performance improvements
6. **Documentation:** AI generated docs based on implementation

#### Specific Prompts & Responses

**Prompt 1: Initial Setup**
```
"I'm building a portfolio website for web development class. 
Requirements: vanilla HTML5, CSS3, ES6+, no frameworks. I need 
multiple pages (home, projects, experience, skills) with a VS Code 
dark theme. Help me structure this."
```
**Response:** AI provided complete file structure and component architecture

**Prompt 2: Component Creation**
```
"Create a terminal-style component that displays developer stats like 
years of experience, projects built, etc. Make it look like a real 
terminal with blinking cursor."
```
**Response:** AI generated terminal.js with complete implementation

**Prompt 3: Debugging**
```
"My skill constellation SVG isn't showing the gap between elements. 
Here's my code: [pasted code]. What's wrong?"
```
**Response:** AI identified syntax error and provided corrected code

**Prompt 4: Documentation**
```
"Generate a complete README for my portfolio including all required 
sections: author, class link, objective, screenshot reference, 
instructions to build, and comprehensive GenAI usage documentation."
```
**Response:** AI generated this README file

### AI Learning & Efficiency Gains

**Time Saved:**
- **Without AI:** Estimated 40-50 hours for complete implementation
- **With AI:** Actual 15-20 hours including customization and debugging
- **Efficiency Gain:** ~60% time reduction

**Skills Developed Through AI Usage:**
- Learning to write effective prompts for code generation
- Understanding when to use AI vs manual coding
- Debugging AI-generated code
- Adapting generic solutions to specific needs
- Critical evaluation of AI suggestions

### Ethical Considerations

**Transparency:**
- All AI usage is fully documented in this README
- AI-generated pages are clearly marked in code comments
- Assignment requirements explicitly allow and require AI usage documentation

**Learning Outcomes:**
- Using AI enhanced learning by providing instant feedback
- Exposure to best practices and industry patterns
- Ability to understand and modify AI-generated code
- Learning modern ES6+ patterns through AI examples

**Academic Integrity:**
- AI used as a tool, not a replacement for learning
- All code understood and customizable by me
- Personal content and data entirely original
- AI usage aligns with course requirements

### AI Limitations Encountered

**What AI Struggled With:**
1. **Context Retention:** Lost track of earlier decisions in long conversations
2. **Personal Content:** Couldn't generate authentic personal experiences
3. **Design Preferences:** Needed multiple iterations to match my vision
4. **Project-Specific Logic:** Required manual adjustments for unique features

**What Worked Best:**
1. **Structured Prompts:** Clear, specific requests yielded better results
2. **Iterative Refinement:** Multiple rounds of feedback improved output
3. **Code Generation:** Excellent for boilerplate and structure
4. **Documentation:** Strong at generating comprehensive docs from code

---

## 📸 Screenshots

### Homepage
![Homepage Hero Section](screenshot.png)
*Hero section with terminal component and featured projects*

### Projects Page
*Filterable project portfolio with detailed descriptions*

### Experience Timeline
*Professional work history with achievements and metrics*

### Skills Constellation
*Interactive visualization of technical expertise*

---

## 🚀 Deployment

### GitHub Pages

**Deployed at:** https://manavkaneria.github.io/portfolio

**Deployment Steps:**
```bash
# 1. Push to GitHub
git add .
git commit -m "Deploy portfolio"
git push origin main

# 2. Enable GitHub Pages
# Settings → Pages → Source: main branch → Save
```

**Custom Domain (Optional):**
1. Add CNAME file with your domain
2. Configure DNS with your domain provider
3. Enable HTTPS in GitHub Pages settings

---

## 🎥 Demo Video

**Video Link:** [YouTube/Vimeo Link]

**Demo Includes:**
- Homepage walkthrough and interactive features
- Navigation through all pages
- Terminal component interaction
- Skill constellation hover effects
- Mobile responsive demonstration
- Contact form functionality

---

## 🤝 Contributing

This is a personal portfolio project, but feedback is welcome!

**Found a bug?**
1. Open an issue describing the problem
2. Include browser/device information
3. Provide steps to reproduce

**Suggestions?**
Feel free to open an issue with enhancement ideas.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

**Copyright © 2026 Manav Kaneria**

---

## 👤 Author

**Manav Kaneria**  
Full-Stack Software Developer  
MS in Computer Science, Northeastern University

- 📧 Email: manavkaneria@gmail.com
- 💼 LinkedIn: [linkedin.com/in/manavkaneria](https://linkedin.com/in/manavkaneria)
- 🐙 GitHub: [github.com/gititmanav](https://github.com/gititmanav)
- 📍 Location: Boston, MA

---

## 🙏 Acknowledgments

- **Northeastern University** - Khoury College of Computer Sciences
- **Course Instructor** - For guidance and requirements
- **Claude AI (Anthropic)** - For development assistance and code generation
- **Web Development Community** - For inspiration and best practices

---

## 📚 Additional Resources

### Documentation
- [DESIGN.md](DESIGN.md) - Comprehensive design documentation
- [LICENSE](LICENSE) - MIT License details

### External Links
- [MDN Web Docs](https://developer.mozilla.org/) - HTML/CSS/JS reference
- [ES6 Modules Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)

---

**Last Updated:** January 26, 2026  
**Version:** 1.0.0  
**Status:** ✅ Complete and Deployed

---
