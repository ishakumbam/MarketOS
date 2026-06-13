# MarketOS — The AI Marketing OS

> Plan campaigns, create content, analyze performance and automate marketing workflows — from one intelligent platform.

**Live site:** [spiffy-lily-f82514.netlify.app](https://spiffy-lily-f82514.netlify.app)

---

## What this is

MarketOS is a fully functional multi-page marketing website built with a custom React-based design canvas runtime (`dc-runtime`). It includes a landing page, product page, solutions, pricing, customer testimonials, a live dashboard demo, and a sign-in/app page — all with a dark glassmorphism aesthetic, Higgsfield-inspired animations, and a live waitlist capture system.

---

## Pages

| File | Route | Description |
|---|---|---|
| `index.html` | `/` | Landing page — hero, features, pricing preview, CTA |
| `product.html` | `/product` | Five product modules in detail |
| `solutions.html` | `/solutions` | Role-based solutions (CMO, Agency, Startup, etc.) |
| `pricing.html` | `/pricing` | Pricing tiers with monthly/annual toggle + FAQ |
| `customers.html` | `/customers` | Social proof, logo marquee, testimonials, case studies |
| `dashboard.html` | `/dashboard` | Live dashboard demo with KPIs and charts |
| `app.html` | `/app` | Full app (sign-in / onboarding flow) |
| `404.html` | — | Branded not-found page |

---

## Tech stack

- **Rendering:** [`dc-runtime`](./support.js) — a custom React 18 template engine. React loads from [unpkg CDN](https://unpkg.com) at runtime; no build step required.
- **Fonts:** Geist + Geist Mono via Google Fonts
- **Styling:** Inline CSS (per dc-runtime convention) + [`enhance.css`](./enhance.css) for global Higgsfield-inspired layers
- **Deployment:** Netlify (static, drag-and-drop or GitHub auto-deploy)

---

## Project structure

```
MarketOS/
├── index.html          # Landing page
├── product.html
├── solutions.html
├── pricing.html
├── customers.html
├── dashboard.html
├── app.html
├── 404.html
│
├── support.js          # dc-runtime (React template engine) — do not edit
├── enhance.css         # Higgsfield-style visual layer (grain, cursor glow, shimmer)
├── waitlist.js         # Email capture modal — intercepts all CTA clicks
├── mobile-nav.js       # Responsive hamburger menu
├── calendly.js         # "Book a demo" Calendly popup integration
│
├── favicon.svg         # SVG favicon (star mark logo)
├── og-image.svg        # Open Graph image (1200×630) for social sharing
│
├── netlify.toml        # Netlify deploy config (404 routing, headers, redirects)
│
└── _ds/                # Design system bundle (used by dc-runtime)
    └── kt-one-design-system-*/
        └── _ds_bundle.js
```

---

## Deploying to Netlify

### Option A — drag and drop (instant)

1. Go to [netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire `MarketOS` folder onto the page
3. Done — live in ~30 seconds

### Option B — GitHub auto-deploy (recommended)

1. Push this repo to GitHub (already done)
2. In Netlify: **Add new site → Import from Git → GitHub → ishakumbam/MarketOS**
3. Build settings: leave blank (no build command, publish directory = `.`)
4. Every push to `main` auto-deploys

---

## Configuration

### Waitlist form (Formspree)

The waitlist modal submits to Formspree. The form ID `mykalgpg` is already wired in [`waitlist.js`](./waitlist.js).

To swap to a different form, find this line in `waitlist.js`:
```js
fetch('https://formspree.io/f/mykalgpg', {
```
Replace the URL with your own Formspree endpoint, or swap the `fetch` block for any other service (Loops, Mailchimp, ConvertKit, etc.).

### Calendly ("Book a demo")

The Calendly URL is set in [`calendly.js`](./calendly.js):
```js
var CALENDLY_URL = 'https://calendly.com/ishakumbam5';
```
Change this to any Calendly link. The script intercepts any link whose text contains "book a demo" or "talk to sales".

### Analytics (Plausible)

Each page includes:
```html
<script defer data-domain="spiffy-lily-f82514.netlify.app"
        src="https://plausible.io/js/script.js"></script>
```
To activate:
1. Create a free account at [plausible.io](https://plausible.io)
2. Add `spiffy-lily-f82514.netlify.app` (or your custom domain) as a site
3. Data starts flowing immediately — no code change needed

### Custom domain

1. Buy a domain (Namecheap, Cloudflare, etc.)
2. In Netlify: **Site settings → Domain management → Add custom domain**
3. Point your DNS to Netlify's nameservers
4. Find-replace `spiffy-lily-f82514.netlify.app` → your domain across all HTML files and `waitlist.js`

---

## Local development

No build tools needed. Just serve the folder with any static server:

```bash
# Python
python3 -m http.server 3000

# Node (npx)
npx serve .

# VS Code
# Install "Live Server" extension, right-click index.html → Open with Live Server
```

Then open [http://localhost:3000](http://localhost:3000).

> **Note:** The pages require an internet connection at load time — React 18 is fetched from unpkg CDN by `support.js`. This happens automatically and takes ~100ms on a normal connection.

---

## Visual enhancements (`enhance.css`)

The [`enhance.css`](./enhance.css) file sits on top of the dc-runtime styles and adds:

- **Film grain** — animated SVG noise overlay at 2.8% opacity
- **Cursor glow** — soft radial gradient that follows the mouse (via `waitlist.js`)
- **Cinematic orbs** — deeper blur + brightness variation on the background gradient blobs
- **CTA shimmer** — sweep animation on all primary purple buttons
- **Deeper glassmorphism** — `blur(24px) saturate(140%)` on all backdrop-filter elements
- **Scroll reveals** — smoother easing curve on section entrance animations

---

## Modifying page content

Each `.html` page uses the dc-runtime template format:

```html
<x-dc>
  <helmet><!-- CSS injected into <head> --></helmet>
  <!-- Template HTML with {{ expressions }} -->
  <!-- <sc-for list="{{ items }}" as="item">...</sc-for> -->
</x-dc>
<script type="text/x-dc" data-dc-script>
class Component extends DCLogic {
  state = { ... };
  renderVals() { return { /* data bound to template */ }; }
}
</script>
```

Edit the template HTML directly. For data changes (copy, stats, pricing tiers), find the relevant `buildData()` method in the `<script data-dc-script>` block and update the values there.

---

## License

MIT — do whatever you want with it.
