# 🎮 ARCADE NEXUS — 10 Games in One

A beautiful neon-themed arcade with 10 fully playable games, built with pure HTML, CSS & JavaScript. No frameworks, no dependencies, no build tools needed. Just open and play!

## 🕹️ Games Included

| # | Game | Description | Controls |
|---|------|-------------|----------|
| 1 | 🐍 **Snake** | Classic snake — eat, grow, survive | Arrow Keys / WASD |
| 2 | 🧱 **Breakout** | Smash bricks with your paddle | Mouse / Arrow Keys |
| 3 | 🟦 **Tetris** | Stack blocks & clear lines | Arrow Keys + Space |
| 4 | 🐤 **Flappy Bird** | Tap to fly through pipes | Space / Click |
| 5 | 🚀 **Asteroids** | Shoot space rocks, survive waves | Arrow Keys + Space |
| 6 | 🃏 **Memory Match** | Find matching emoji pairs | Click |
| 7 | 🏓 **Pong** | Beat the AI in a rally | Mouse / W-S |
| 8 | 💣 **Minesweeper** | Reveal the grid safely | Left/Right Click |
| 9 | ⌨️ **Speed Typing** | Type falling words fast | Keyboard |
| 10 | 🔴 **Simon Says** | Repeat the color sequence | Click |

## 🚀 Live Demo

**[▶ Play Now →](https://your-deployment-url.vercel.app)**

## ✨ Features

- 🎨 Stunning neon cyberpunk design with animated backgrounds
- 📱 Mobile-friendly with touch controls & on-screen D-pad
- 🏆 High score tracking per game
- ⚡ No build step — pure vanilla HTML/CSS/JS
- 🌐 Deploy anywhere in seconds

## 📁 Project Structure

```
arcade-nexus/
├── index.html              ← Game lobby / main menu
├── css/
│   └── main.css            ← Shared styles
├── js/
│   └── lobby.js            ← Lobby game cards logic
└── games/
    ├── snake/index.html
    ├── breakout/index.html
    ├── tetris/index.html
    ├── flappy/index.html
    ├── asteroids/index.html
    ├── memory/index.html
    ├── pong/index.html
    ├── minesweeper/index.html
    ├── typing/index.html
    └── simon/index.html
```

## 🖥️ Local Development

No setup required!

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/arcade-nexus.git
cd arcade-nexus

# Open in browser (any of these work)
open index.html
# OR use a local server
npx serve .
# OR
python3 -m http.server 3000
```

## 🌐 Deploy to Vercel

### Method 1: Drag & Drop (Easiest)
1. Go to [vercel.com](https://vercel.com)
2. Drag the `arcade-nexus` folder onto the page
3. Done! 🎉

### Method 2: GitHub Integration
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → "Add New Project"
3. Import your GitHub repo
4. Click **Deploy** — no configuration needed

### Method 3: Vercel CLI
```bash
npm i -g vercel
vercel
```

## 📤 Push to GitHub

```bash
git init
git add .
git commit -m "🎮 Initial commit — Arcade Nexus with 10 games"
git remote add origin https://github.com/YOUR_USERNAME/arcade-nexus.git
git branch -M main
git push -u origin main
```

## 🛠️ Built With

- Pure HTML5 Canvas for games
- CSS3 with custom properties, animations & blur effects
- Vanilla JavaScript — zero dependencies
- Google Fonts (Orbitron + Rajdhani)

## 📄 License

MIT License — free to use, modify and distribute!

---

**Made with ❤️ — ARCADE NEXUS**
