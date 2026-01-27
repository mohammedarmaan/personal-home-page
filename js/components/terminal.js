// Terminal Component - Vanilla ES6+ (Static Display)

export function createTerminal() {
  const terminal = document.createElement('div');
  terminal.className = 'terminal w-full max-w-3xl mx-auto';

  terminal.innerHTML = `
    <div class="terminal-header">
      <div class="flex gap-2">
        <div class="terminal-dot bg-destructive"></div>
        <div class="terminal-dot" style="background-color: #eab308;"></div>
        <div class="terminal-dot terminal-green"></div>
      </div>
      <span class="text-xs text-muted-foreground font-mono">
        manav@portfolio:~
      </span>
      <div style="flex: 1;"></div>
    </div>
    <div class="terminal-body h-auto overflow-y-auto font-mono text-sm" id="terminal-body">
      <div class="text-foreground mb-3">
        Welcome to Manav's Portfolio Terminal v1.0.0
      </div>
      
      <div class="terminal-green mb-1">$ manav --init</div>
      <div class="text-foreground mb-1">&gt; Loading profile...</div>
      <div class="text-foreground mb-1">&gt; Role: Full-Stack Software Developer</div>
      <div class="text-foreground mb-1">&gt; Focus: Backend systems, scalable APIs, cloud-native applications</div>
      <div class="text-foreground mb-4">&gt; Current Mission: Building reliable software &amp; exploring AI systems</div>
      
      <div class="terminal-green mb-1">$ manav --stats</div>
      <div class="text-foreground mb-1">&gt; Years Coding: 4+</div>
      <div class="text-foreground mb-1">&gt; Projects Built: 15+</div>
      <div class="text-foreground mb-1">&gt; APIs Shipped: 20+</div>
      <div class="text-foreground mb-4">&gt; Bugs Fixed: ∞ (still counting)</div>
      
      <div class="terminal-green mb-1">$ manav --motto</div>
      <div class="text-foreground mb-4">"Any sufficiently advanced technology is indistinguishable from magic."</div>
      
      <div class="flex items-center opacity-50">
        <span class="terminal-prompt">$</span>
        <span class="terminal-cursor animate-pulse ml-2"></span>
      </div>
    </div>
  `;

  return terminal;
}
