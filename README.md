# Pawan Kumar — Portfolio

A modern, cinematic portfolio built with **Next.js 14**, **GSAP**, and **Three.js**.

## 🚀 Live Site
<!-- GitHub Pages link yahan aayega deployment ke baad -->
**[Live Demo →](https://pawanlabs.github.io/pawan-kumar-portfolio)**

---

## ✨ Features
- 🎬 Cinematic video intro with autoplay audio (unlocks on first user interaction)
- ✨ Three.js particle effects
- 🎨 GSAP scroll animations
- 📱 Fully responsive
- ⚡ Static export — works on GitHub Pages

---

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📦 Build & Deploy

```bash
# Build static export (generates /out folder)
npm run build
```

Deploy is **automatic via GitHub Actions** — just push to `main` branch.

---

## 🔧 GitHub Pages Setup (One-time)

1. Go to your repo → **Settings → Pages**
2. Source: **GitHub Actions**
3. Push to `main` → site auto-deploys!

---

## 📁 Project Structure

```
portfolio/
├── app/              # Next.js App Router
├── components/
│   ├── VideoIntro/   # Hero section with video + audio
│   ├── CinematicLayer/ # Three.js particles
│   ├── About/
│   ├── Skills/
│   ├── Projects/
│   └── Contact/
├── public/
│   └── video.mp4     # Hero background video
└── .github/
    └── workflows/
        └── deploy.yml # Auto-deploy to GitHub Pages
```

---

## 🎵 Audio Autoplay Note

Browsers block audio autoplay by default. This portfolio **automatically plays audio** as soon as the user makes their first interaction (click, scroll, or keypress) — no popup needed.
