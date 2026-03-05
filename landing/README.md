# Queryx Landing Page

Static dark-mode landing page for [Queryx](https://github.com/langoustine69/queryx) — an agent-native search API with x402 micropayments on Base.

## Files

```
landing/
├── index.html   — semantic HTML, all sections
├── styles.css   — pure CSS, dark theme, responsive
├── app.js       — vanilla JS (nav toggle, copy buttons, scroll animations)
└── README.md    — this file
```

## Deploy on Railway (Static)

1. Create a new Railway project → **Static** service
2. Set root directory to `landing/`
3. Deploy — no build step needed

Or serve with any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages).

## Local Preview

```bash
npx serve landing/
# or
python3 -m http.server 8080 --directory landing/
```

## Design Tokens

| Token     | Value     |
|-----------|-----------|
| Background | `#0a0a0a` |
| Surface    | `#141414` |
| Accent     | `#6366F1` |
| Text       | `#f4f4f5` |
| Muted      | `#71717a` |
| Green      | `#10B981` |
| Red        | `#EF4444` |
| Font       | Inter / system-ui |

## Features

- Pure HTML/CSS/JS — zero frameworks, zero CDN dependencies (font is preloaded from Google Fonts, swappable with system-ui fallback)
- Mobile responsive (breakpoints at 900px, 768px, 480px)
- Smooth scroll-triggered animations via IntersectionObserver
- Copy-to-clipboard for curl and JSON examples
- Collapsible JSON response block
- Full keyboard accessibility (`:focus-visible`, ARIA attributes)
- Prefers-reduced-motion respected
- Lighthouse Performance target: >90

## License

MIT
