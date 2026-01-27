// Skill Constellation Component - Vanilla ES6+

import { skills } from '../data/portfolio.js';

const allSkills = [
  ...skills.languages.map((s) => ({ name: s, category: 'languages' })),
  ...skills.frameworks.map((s) => ({ name: s, category: 'frameworks' })),
  ...skills.cloud.map((s) => ({ name: s, category: 'cloud' })),
  ...skills.databases.map((s) => ({ name: s, category: 'databases' })),
  ...skills.tools.map((s) => ({ name: s, category: 'tools' })),
];

const categoryColors = {
  languages: 'hsl(291, 47%, 60%)',
  frameworks: 'hsl(48, 89%, 70%)',
  cloud: 'hsl(174, 62%, 55%)',
  databases: 'hsl(95, 38%, 62%)',
  tools: 'hsl(29, 54%, 61%)',
};

export function createSkillConstellation() {
  const section = document.createElement('section');
  section.className = 'section relative overflow-hidden';

  const container = document.createElement('div');
  container.className = 'container max-w-6xl';

  const width = 800;
  const height = 500;
  const padding = 60;

  // Generate node positions
  const nodes = allSkills.map((skill, i) => {
    const angle = (i / allSkills.length) * Math.PI * 2;
    const radius = 120 + Math.random() * 100;
    const centerX = width / 2;
    const centerY = height / 2;

    const x = Math.max(
      padding,
      Math.min(
        width - padding,
        centerX + Math.cos(angle) * radius + (Math.random() - 0.5) * 80,
      ),
    );
    const y = Math.max(
      padding,
      Math.min(
        height - padding,
        centerY + Math.sin(angle) * radius + (Math.random() - 0.5) * 60,
      ),
    );

    // Generate connections (2-3 connections per node)
    const numConnections = 2 + Math.floor(Math.random() * 2);
    const connections = [];
    for (let j = 0; j < numConnections; j++) {
      const target = Math.floor(Math.random() * allSkills.length);
      if (target !== i && !connections.includes(target)) {
        connections.push(target);
      }
    }

    return {
      name: skill.name,
      category: skill.category,
      x,
      y,
      connections,
    };
  });

  container.innerHTML = `
    <div class="section-header mb-12 flex flex-col">
    <div">
      <div class="section-divider"></div>
      <h2 class="section-title font-mono">
        <span class="syntax-comment">// </span>
        <span class="syntax-variable">skills</span>
        <span class="syntax-operator">.</span>
        <span class="syntax-function">constellation</span>
        <span class="syntax-operator">()</span>
      </h2>
      <div class="section-divider"></div>
    </div>
    <p class="text-center text-muted-foreground mb-8">
      Hover over nodes to explore the skill network
    </p>

    <!-- Legend -->
    <div class="skill-legend mb-8">
      ${Object.entries(categoryColors)
        .map(
          ([category, color]) => `
        <div class="legend-item">
          <div class="legend-dot" style="background-color: ${color};"></div>
          <span class="legend-label">${category}</span>
        </div>
      `,
        )
        .join('')}
    </div>
    </div>

    <!-- Constellation SVG -->
    <div class="flex flex-row" style="gap: 15px;">
    <div class="skill-constellation">
      <svg width="100%" height="${height}" viewBox="0 0 ${width} ${height}" class="w-full">
        ${nodes
          .map((node, i) =>
            node.connections
              .map((targetIdx, j) => {
                const target = nodes[targetIdx];
                if (!target) return '';
                return `
              <line
                x1="${node.x}"
                y1="${node.y}"
                x2="${target.x}"
                y2="${target.y}"
                stroke="hsl(220, 13%, 20%)"
                stroke-width="1"
                stroke-opacity="0.3"
                class="connection-line"
                data-node-1="${i}"
                data-node-2="${targetIdx}"
              />
            `;
              })
              .join(''),
          )
          .join('')}

        ${nodes
          .map((node, i) => {
            const color = categoryColors[node.category];
            return `
            <g class="skill-node-group" data-index="${i}">
              <circle
                cx="${node.x}"
                cy="${node.y}"
                r="6"
                fill="${color}"
                class="skill-node"
                style="cursor: pointer; transition: r 0.3s ease;"
                data-name="${node.name}"
                data-category="${node.category}"
              />
            </g>
          `;
          })
          .join('')}
      </svg>
    </div>

    <!-- Skills list (mobile-friendly) -->
    <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
      ${Object.entries(skills)
        .slice(0, 5)
        .map(
          ([category, items]) => `
        <div class="bg-card rounded-lg border border-border p-4">
          <h4 class="text-xs font-mono mb-2 uppercase" style="color: ${categoryColors[category] || 'hsl(207, 90%, 61%)'};">
            ${category}
          </h4>
          <ul class="space-y-1">
            ${items
              .slice(0, 4)
              .map(
                (item) => `
              <li class="text-xs text-muted-foreground font-mono truncate">${item}</li>
            `,
              )
              .join('')}
            ${items.length > 4 ? `<li class="text-xs text-muted-foreground/50 font-mono">+${items.length - 4} more</li>` : ''}
          </ul>
        </div>
      `,
        )
        .join('')}
    </div>
  </div>
  `;

  section.appendChild(container);

  // Add interactivity
  const skillNodes = section.querySelectorAll('.skill-node');
  const connectionLines = section.querySelectorAll('.connection-line');
  let hoveredSkill = null;

  skillNodes.forEach((node, i) => {
    node.addEventListener('mouseenter', () => {
      hoveredSkill = node.getAttribute('data-name');
      const category = node.getAttribute('data-category');
      const color = categoryColors[category];

      // Highlight node
      node.setAttribute('r', '8');
      node.style.filter = `drop-shadow(0 0 8px ${color})`;

      // Highlight connections
      connectionLines.forEach((line) => {
        const node1 = line.getAttribute('data-node-1');
        const node2 = line.getAttribute('data-node-2');
        if (node1 === i.toString() || node2 === i.toString()) {
          line.setAttribute('stroke', color);
          line.setAttribute('stroke-width', '2');
          line.setAttribute('stroke-opacity', '0.8');
        }
      });

      // Show label
      const svg = node.closest('svg');
      const labelGroup = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'g',
      );
      labelGroup.setAttribute('class', 'skill-label');

      const rect = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'rect',
      );
      rect.setAttribute(
        'x',
        (parseFloat(node.getAttribute('cx')) - 50).toString(),
      );
      rect.setAttribute(
        'y',
        (parseFloat(node.getAttribute('cy')) - 35).toString(),
      );
      rect.setAttribute('width', '100');
      rect.setAttribute('height', '24');
      rect.setAttribute('rx', '4');
      rect.setAttribute('fill', 'hsl(220, 13%, 12%)');
      rect.setAttribute('stroke', color);
      rect.setAttribute('stroke-width', '1');

      const text = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'text',
      );
      text.setAttribute('x', node.getAttribute('cx'));
      text.setAttribute(
        'y',
        (parseFloat(node.getAttribute('cy')) - 19).toString(),
      );
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('fill', 'hsl(220, 9%, 87%)');
      text.setAttribute('font-size', '12');
      text.setAttribute('font-family', 'Fira Code, monospace');
      text.textContent = hoveredSkill;

      labelGroup.appendChild(rect);
      labelGroup.appendChild(text);
      svg.appendChild(labelGroup);
    });

    node.addEventListener('mouseleave', () => {
      hoveredSkill = null;

      // Reset node
      node.setAttribute('r', '6');
      node.style.filter = 'none';

      // Reset connections
      connectionLines.forEach((line) => {
        line.setAttribute('stroke', 'hsl(220, 13%, 20%)');
        line.setAttribute('stroke-width', '1');
        line.setAttribute('stroke-opacity', '0.3');
      });

      // Remove label
      const label = section.querySelector('.skill-label');
      if (label) {
        label.remove();
      }
    });
  });

  return section;
}
