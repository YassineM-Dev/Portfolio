# Yassine — Portfolio

Minimalist, fast, security-hardened software & web developer portfolio showcasing Yassine's desktop tools, web platforms, Discord bots, video editing services, and live Cloud Firestore client reviews.

**Live Site:** [yassinem-dev.github.io/Portfolio](https://yassinem-dev.github.io/Portfolio/)
**Direct Review Page:** [yassinem-dev.github.io/Portfolio/review/](https://yassinem-dev.github.io/Portfolio/review/)

## Featured Projects

1. **[AlgoStudio](https://github.com/YassineM-Dev/algostudio)** — Cross-platform IDE (`TypeScript`, `React`, `Electron`, `Monaco Editor`) for Windows, Android, and iOS to write and run Tunisian-convention algorithmic pseudocode with automatic TDO, execution trace, a 12-chapter guide, 27 standard modules, and a 2008–2026 Bac exams archive.
2. **[Compresseur App](https://github.com/YassineM-Dev/CompresseurApp)** — Self-contained Windows desktop utility (`C#`, `.NET 8`, `FFmpeg`, `Windows Forms`) for high-quality `libx264` CRF video compression, instant 60 / 120 FPS TikTok timestamp patching, and Discord Rich Presence.
3. **[Bac For All](https://yassinem-dev.github.io/Bac-For-All/)** ([Source](https://github.com/YassineM-Dev/Bac-For-All)) — Educational revision platform featuring 65 structured summaries across all 6 Tunisian Baccalaureate sections, instant search, and progress tracking.
4. **[Gaming Portfolio](https://king-joyboy-dev.github.io/Joyboy/)** — Official creator website for JOYBOY combining gaming, video editing links, animated stats, HTML5 Canvas effects, and an integrated digital store.
5. **[Routine App](https://github.com/YassineM-Dev/RoutineApp)** — Minimalist cross-platform daily routine organizer (`Windows .exe`, `Android .apk`, `iOS .ipa`) with custom schedules, tasks, prayer tracker, study list, notes, and `AR / FR / EN` support.
6. **[Optimise Panel](https://github.com/YassineM-Dev/JoyboyOptimisePanel)** — Lightweight Windows PC and gaming optimization panel (`C#`, `.NET 8`, `WPF`) featuring system cleaning, process debloating, low-latency network tweaks, Cloudflare DNS (`1.1.1.1`), FPS presets, Restore Point safety, and Discord Rich Presence.
7. **Discord System Bot** — All-in-one modular Discord server management system (`Python`, `discord.py`, `SQLite`, `Slash Commands`) featuring moderation, security protection, tickets, audit logs, greetings, autoroles, giveaways, voice tools, custom embeds, and social alerts.
8. **Discord Nuke Server Bot** *(Private)* — Private `Python` / `discord.py` automation project built for rapid server reset workflows and controlled anti-nuke protection stress testing (no public release).

## Security Highlights

- **Strict Content Security Policy**: Zero `'unsafe-inline'` scripts (`script-src 'self' https://www.gstatic.com`), `frame-src 'none'`, `worker-src 'none'`, `object-src 'none'`, `base-uri 'self'`, and `Referrer-Policy: strict-origin-when-cross-origin`.
- **XSS & Clickjacking Protection**: Full HTML escaping, `safeUrl()` protocol filtering, `rel="noopener noreferrer"` on all external links, frozen store exports, and clickjacking frame-busting in `theme-init.js`.
- **Cloud Firestore Rules**: Strict server-side enforcement of 1 permanent, immutable review per Firebase Anonymous Auth UID (`allow update, delete: if false`), bounded queries (`<= 100`), exact-field schema & `serverTimestamp()` validation, and default-deny on all other paths.
- **Anti-Bot Guards**: Off-screen honeypot fields, minimum interaction timing checks, client cooldown throttling, and RFC 9116 `.well-known/security.txt`.

## Project Structure

```text
Portfolio/
├── index.html
├── reviews.html
├── review/
│   └── index.html
├── favicon.ico
├── robots.txt
├── .nojekyll
├── .gitignore
├── .firebaserc
├── firebase.json
├── firestore.rules
├── firestore.indexes.json
├── README.md
├── .well-known/
│   └── security.txt
└── assets/
    ├── favicon.svg
    ├── css/
    │   └── styles.css
    └── js/
        ├── theme-init.js
        ├── data.js
        ├── reviews-store.js
        ├── app.js
        └── reviews.js
```

## Contact

- Email: `yassinemami41@gmail.com`
- GitHub: [github.com/YassineM-Dev](https://github.com/YassineM-Dev)
- Instagram: [@yassinemami18](https://instagram.com/yassinemami18)
