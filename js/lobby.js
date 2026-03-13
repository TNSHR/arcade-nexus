const GAMES = [
  // {
  //   id: 'snake', title: 'SNAKE', icon: '🐍', tag: 'CLASSIC',
  //   desc: 'Eat glowing food to grow your snake. Don\'t crash into walls or yourself!',
  //   controls: '↑ ↓ ← → Arrow Keys or WASD',
  //   accent: '#06ffa5', c1: 'rgba(6,255,165,0.08)', c2: 'rgba(0,245,255,0.04)', glow: 'rgba(6,255,165,0.25)'
  // },
  // {
  //   id: 'breakout', title: 'BREAKOUT', icon: '🧱', tag: 'ACTION',
  //   desc: 'Bounce the ball and smash through all the bricks. Don\'t let it fall!',
  //   controls: 'Mouse or ← → Arrow Keys',
  //   accent: '#00f5ff', c1: 'rgba(0,245,255,0.08)', c2: 'rgba(131,56,236,0.04)', glow: 'rgba(0,245,255,0.25)'
  // },
  {
    id: 'tetris', title: 'TETRIS', icon: '🟦', tag: 'PUZZLE',
    desc: 'Stack falling blocks, clear lines and rack up a massive score!',
    controls: '← → to move, ↑ rotate, ↓ drop',
    accent: '#8338ec', c1: 'rgba(131,56,236,0.08)', c2: 'rgba(255,0,110,0.04)', glow: 'rgba(131,56,236,0.25)'
  },
  // {
  //   id: 'flappy', title: 'FLAPPY BIRD', icon: '🐤', tag: 'ENDLESS',
  //   desc: 'Tap to flap through an endless gauntlet of pipes. How far can you go?',
  //   controls: 'Space or Click / Tap to flap',
  //   accent: '#ffbe0b', c1: 'rgba(255,190,11,0.08)', c2: 'rgba(255,0,110,0.04)', glow: 'rgba(255,190,11,0.25)'
  // },
  // {
  //   id: 'asteroids', title: 'ASTEROIDS', icon: '🚀', tag: 'SHOOTER',
  //   desc: 'Pilot your ship and destroy incoming asteroids before they destroy you!',
  //   controls: '← → rotate, ↑ thrust, Space shoot',
  //   accent: '#ff006e', c1: 'rgba(255,0,110,0.08)', c2: 'rgba(131,56,236,0.04)', glow: 'rgba(255,0,110,0.25)'
  // },
  {
    id: 'memory', title: 'MEMORY MATCH', icon: '🃏', tag: 'MEMORY',
    desc: 'Flip cards and find all matching emoji pairs using your memory!',
    controls: 'Click cards to flip them',
    accent: '#ff9500', c1: 'rgba(255,149,0,0.08)', c2: 'rgba(255,190,11,0.04)', glow: 'rgba(255,149,0,0.25)'
  },
  {
    id: 'pong', title: 'PONG', icon: '🏓', tag: 'SPORTS',
    desc: 'The original arcade classic. Beat the AI in a fast-paced rally battle!',
    controls: 'Mouse or W/S keys to move paddle',
    accent: '#00f5ff', c1: 'rgba(0,245,255,0.05)', c2: 'rgba(6,255,165,0.04)', glow: 'rgba(0,245,255,0.2)'
  },
  {
    id: 'minesweeper', title: 'MINESWEEPER', icon: '💣', tag: 'PUZZLE',
    desc: 'Reveal the grid without hitting a mine. Use logic to find them all!',
    controls: 'Left click reveal · Right click flag',
    accent: '#ff006e', c1: 'rgba(255,0,110,0.06)', c2: 'rgba(255,190,11,0.04)', glow: 'rgba(255,0,110,0.2)'
  },
  {
    id: 'typing', title: 'SPEED TYPING', icon: '⌨️', tag: 'SKILL',
    desc: 'Type the falling words before they hit the ground. Speed is survival!',
    controls: 'Type words on your keyboard',
    accent: '#06ffa5', c1: 'rgba(6,255,165,0.06)', c2: 'rgba(0,245,255,0.04)', glow: 'rgba(6,255,165,0.2)'
  },
  {
    id: 'simon', title: 'SIMON SAYS', icon: '🔴', tag: 'MEMORY',
    desc: 'Watch the flashing sequence and repeat it back. Each round gets harder!',
    controls: 'Click the colored buttons in order',
    accent: '#8338ec', c1: 'rgba(131,56,236,0.08)', c2: 'rgba(255,0,110,0.04)', glow: 'rgba(131,56,236,0.25)'
  }
];

function renderGames() {
  const grid = document.getElementById('gameGrid');
  GAMES.forEach((g, i) => {
    const card = document.createElement('a');
    card.href = `games/${g.id}/index.html`;
    card.className = 'game-card';
    card.style.cssText = `--accent:${g.accent};--c1:${g.c1};--c2:${g.c2};--glow:${g.glow};animation-delay:${i*0.06}s`;
    card.innerHTML = `
      <div class="card-number">GAME ${String(i+1).padStart(2,'0')}</div>
      <span class="card-tag">${g.tag}</span>
      <span class="card-icon">${g.icon}</span>
      <div class="card-title">${g.title}</div>
      <div class="card-desc">${g.desc}</div>
      <div class="card-controls">🎮 ${g.controls}</div>
      <span class="play-btn">▶ PLAY NOW</span>
      <div class="card-glow-orb"></div>
    `;
    grid.appendChild(card);
  });
}

renderGames();
