# Gaurav Jangid — Personal Developer Portfolio

<div align="center">
  <a href="https://gaurav-jangid-byte.github.io/portfolio/">
    <img src="https://img.shields.io/badge/🌐_Live_Deployment-gaurav--jangid--byte.github.io%2Fportfolio-6366f1?style=for-the-badge&logoColor=white" alt="Live Demo" />
  </a>
  <a href="https://github.com/gaurav-jangid-byte">
    <img src="https://img.shields.io/badge/GitHub-gaurav--jangid--byte-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Profile" />
  </a>
  <a href="https://www.linkedin.com/in/gaurav-jangid-52b918411">
    <img src="https://img.shields.io/badge/LinkedIn-Gaurav_Jangid-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
</div>

<br />

A production-quality personal developer portfolio engineered for **Gaurav Jangid**, Computer Science Engineering student (7th Semester) and aspiring Software / Application Developer based in Jaipur, Rajasthan, India.

Built with **React 19**, **TypeScript**, **Tailwind CSS v4**, and modern web standards.

---

## 🌟 Features & Highlights

- **Minimalist World Chronometer & Solar Clock (Live Creative Product)**:
  - Exact implementation of the Swiss minimalist digital timepiece requested in 3 distinct modes:
    - ⚪ **White Mode**: Warm porcelain canvas (`#ebecee`), stark obsidian typography (`#0a0a0a`), pure white secondary pills.
    - 🔘 **Grey Mode**: Matte industrial slate titanium (`#404552`), crisp monochrome typography, tactile grey pills.
    - ⚫ **Black Mode**: Deep OLED pitch black (`#000000`), bone-white typography, stealth glass controls.
  - **Live Dynamic Hours & Stacked Minutes**: Huge bold numbers with tight tracking.
  - **Vertical Mechanical Rolling Seconds Drum**: Triple-number vertical roller drum (`(sec - 1)`, `sec`, `(sec + 1)`) with smooth rolling animation and top/bottom opacity fade.
  - **12h / 24h Interactive Toggle Capsule**: Instant format conversion with smooth sliding indicator.
  - **Astronomical Solar & Daylight Engine**: Accurately computes sunrise, sunset, total daylight hours (`Sun ☀️: 10h 06m`), and solar progress arc for any city.
  - **Interactive Global City Selector (Search 🔍 Tab)**: Multi-line city typography with 1-click modal search across world hubs (Los Angeles, Jaipur, Tokyo, London, New York, Zurich, Dubai, Sydney, Paris, Singapore).
  - **World Clock Matrix (Globe 🌐 Tab)**: Simultaneous side-by-side time comparison across global financial & tech hubs with day/night indicators and time differences.
  - **Focus Timer & Stopwatch Mode (Center ⏱️ Tab / Logo)**: Minimalist Pomodoro focus timer (15m, 25m, 50m) and precision centisecond lap stopwatch.
  - **Zero-Latency Web Audio Synthesizer**: Optional mechanical chronometer tick and haptic click sound using the Web Audio API.
  - **Device Frame vs Full-Screen Immersive View**: Toggle between a photorealistic mobile chassis and a full-viewport ambient clock display.

- **Awwwards-Inspired Visual Design System**:
  - Deep obsidian / charcoal backdrop (`#090a0f`) with refined off-white typography and electric indigo/cyan accents.
  - Generous whitespace, clean card borders (`border-white/[0.08]`), and ambient lighting.
- **Microinteractions & Custom Cursor**:
  - High-performance custom cursor with central tracking dot and ambient trailing ring.
  - Automatically disabled on touch screens (`pointer: coarse`) and respects `prefers-reduced-motion`.
  - Cursor-aware spotlight gradients on cards that illuminate on hover.
  - Subtle 3D perspective tilt on featured project cards.
- **Hero Section**:
  - Live availability pill ("Open to opportunities") with glowing emerald indicator.
  - Impactful headline: *"I turn ideas into digital products."*
  - Interactive constellation canvas: 60fps lightweight floating particle mesh reacting to mouse hover, pausing automatically off-screen.
  - Quick action buttons ("Explore My Work", "Let's Connect", "Resume").
- **Authentic About Section**:
  - Real profile photo of Gaurav Jangid in an illuminated frame.
  - Authentic narrative highlighting 7th-semester CSE background, hands-on builder mindset, and eagerness for entry-level engineering roles.
  - Interactive developer config terminal snippet.
- **7 Featured Project Showcases**:
  1. **Minimalist Swiss World Chronometer** — Multi-Timezone & Solar Astronomical Clock (*Completed*)
  2. **AuraGym Club Manager** — Dual-Role Mobile Gym & Member Management System (*Completed*)
  3. **FleetMgr** — Fleet & Logistics Management Software (*Prototype*)
  4. **Copivo** — Connected Customer & Local Business Platform (*Concept*)
  5. **AirMouse** — Smartphone as a Low-Latency Wireless Mouse & Trackpad (*In Progress*)
  6. **GX1** — Smart On-Demand Printing Application (*Concept*)
  7. **AI-Powered Job Agent** — Intelligent Career Assistant & Application Pipeline (*In Progress*)
  - Each project includes a custom interactive UI mockup simulating the actual product interface, tech stack badges, key highlights, and an in-depth modal case study.
- **Modern Web Standards Compliance**:
  - Native `<dialog closedby="any">` for modals with backdrop light-dismiss fallback.
  - Semantic HTML5, accessible ARIA labels, and keyboard navigation.
- **Categorized Technical Competencies**:
  - Programming Languages, Mobile Development, Backend & Data, AI & Automation, and Developer Tools.
  - Contextual tags (*Core*, *Applied*, *Exploring*) and project cross-references without arbitrary percentage bars.
- **5-Step Engineering Approach**:
  - Visual interactive roadmap detailing how Gaurav scopes, designs, builds, integrates, and refines software.
- **Contact & Connect Section**:
  - Real-time client-side validated contact form with error handling and celebratory confetti.
  - 1-Click "Copy Email" with instant tooltip feedback.
  - Verified LinkedIn link (`https://www.linkedin.com/in/gaurav-jangid-52b918411`).
- **Interactive Resume Modal**:
  - Clean, print-ready digital resume viewer with "Print / Save PDF" and direct file download.

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18.0.0 or higher recommended, tested on v24.16.0)
- npm (v9.0.0 or higher)

### Installation

```bash
# Clone or navigate to the project directory
cd g:\Projects\Portfolio

# Install dependencies
npm install

# Start local development server
npm run dev
```

The application will start at `http://localhost:5173/`.

### Production Build & Preview

```bash
# Typecheck and compile production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## 🛠️ Configuration & Customization Guide

### 1. Updating Personal Information & Links
Open `src/data/portfolioData.ts`. You can edit:
- `PERSONAL_INFO.email`: Change to your preferred contact email.
- `PERSONAL_INFO.linkedin`: Pre-configured to `https://www.linkedin.com/in/gaurav-jangid-52b918411`.
- `PERSONAL_INFO.github`: Replace placeholder with your GitHub profile URL.
- `PERSONAL_INFO.bio`: Refine your personal story or academic achievements.

### 2. Updating Profile Photo
- Replace `public/gaurav-jangid.png` with any new high-resolution photo of yourself.

### 3. Adding Real Project Repositories & APK Downloads
Open `src/data/portfolioData.ts` and locate the `PROJECTS` array:
- Update `githubUrl` with your actual GitHub repository URL for each project.
- Update `liveUrl` if you deploy a live demo or backend.

### 4. Connecting the Contact Form to Receive Real Emails
The contact form in `src/components/Contact.tsx` is ready to connect with any free serverless form service:

#### Option A: Web3Forms (Recommended - 2 mins setup)
1. Get a free Access Key at [web3forms.com](https://web3forms.com).
2. In `src/components/Contact.tsx`, send a `POST` request to `https://api.web3forms.com/submit` inside `handleSubmit`:
   ```ts
   const response = await fetch("https://api.web3forms.com/submit", {
     method: "POST",
     headers: { "Content-Type": "application/json" },
     body: JSON.stringify({
       access_key: "YOUR_ACCESS_KEY_HERE",
       ...formData,
     }),
   });
   ```

#### Option B: Formspree
1. Create a form endpoint at [formspree.io](https://formspree.io).
2. Submit `formData` via POST to your Formspree endpoint URL.

---

## 🌐 One-Click Deployment

### Deploy to Vercel
```bash
npx vercel
```
Or import the repository directly into [Vercel Dashboard](https://vercel.com) with framework preset **Vite**.

### Deploy to Netlify
```bash
npx netlify deploy --prod --dir=dist
```
Or connect the repository on [Netlify](https://netlify.com) with:
- Build command: `npm run build`
- Publish directory: `dist`

### Deploy to GitHub Pages (Automated via GitHub Actions)
1. Push this repository to GitHub:
   ```bash
   git remote add origin https://github.com/gaurav-jangid-byte/portfolio.git
   git branch -M main
   git push -u origin main
   ```
2. In your GitHub repository, navigate to **Settings > Pages**.
3. Under **Build and deployment > Source**, select **GitHub Actions**.
4. The workflow at `.github/workflows/deploy.yml` will automatically build and publish your portfolio at:
   `https://gaurav-jangid-byte.github.io/portfolio/`

---

## 📄 License

Created by **Gaurav Jangid**. Released under the MIT License.
