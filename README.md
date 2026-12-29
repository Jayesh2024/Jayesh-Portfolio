# Jayesh Savle — Portfolio

A responsive developer portfolio showcasing backend engineering, microservices, cloud infrastructure, and DevOps work. Built with React, TypeScript, Vite, and Tailwind CSS with dark and light theme support.

## Highlights

- **Hero Section**: Interactive particle-assembled name heading, typewriter role rotation, primary CTAs, social links, and an interactive **System & Pipeline Telemetry** card with hover/click row details.
- **About**: Concise engineering bio paired with a responsive 4-column metadata row (`Role`, `Location`, `Focus`, `Experience`).
- **Experience**: Timeline layout featuring company tenure, role progression, project engagements, highlights, and stack tags.
- **Projects**: 2-column architecture showcase with repository links and expandable technical notes.
- **Skills Matrix**: Grouped technology overview with official SVG logos (`devicon`, `react-icons`) and outline icons for cloud/architecture concepts.
- **Education & Certification**: Academic background and cloud certification with optional verification links.
- **Writing**: Direct link to Substack writing (`@jayeshsavle`).
- **Contact & Navigation**: Sticky header with active section tracking, copy-email button, direct Gmail compose links, dark/light mode toggle, and a floating back-to-top button.
- **SEO & Social Sharing**: OpenGraph and Twitter card metadata configured in `index.html` with `public/og-card.png`.

## Tech Stack

- **Framework**: React 19 & TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React, `react-icons`, `devicon`

## Project Structure

```text
├── public/
│   ├── demo-resume.pdf
│   ├── logo.svg
│   └── og-card.png
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── FloatingBackToTop.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── PortfolioIcon.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── Reveal.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── SwarmHeading.tsx
│   │   ├── SystemTelemetryCard.tsx
│   │   ├── TypewriterRoles.tsx
│   │   └── WritingSection.tsx
│   ├── data/
│   │   ├── demo.ts
│   │   └── portfolio.ts
│   ├── utils/
│   │   └── portfolioSelectors.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Customizing Content

All portfolio copy, links, skills, experience, projects, telemetry rows, and metadata live in a single file: **`src/data/portfolio.ts`**.

- **Automatic Hiding**: Empty strings (`""`) or placeholder values wrapped in `[brackets]` are hidden automatically across sections and navigation links.
- **Resume Button**: Place your PDF in `public/` and update `profile.resumePath` (e.g., `'/Jayesh_Savle_Resume.pdf'`). While left as `[path/to/resume.pdf]`, the download button stays hidden.
- **Demo Data Toggle**: Set `showDemoData` to `true` in `src/data/portfolio.ts` to preview sample entries from `src/data/demo.ts`. Keep it `false` to display only your live data.
- **Telemetry Card**: Edit `systemTelemetry` in `src/data/portfolio.ts` to adjust the header, status badge, rows, hover descriptions, or footer text.

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Local Development

```bash
npm install
npm run dev
```

The app runs locally at `http://localhost:3000`.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server on port `3000` |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type-checking (`tsc --noEmit`) |
| `npm run clean` | Remove build output (`dist/` and `server.js`) |

## Contact

- **GitHub**: [github.com/Jayesh2024](https://github.com/Jayesh2024)
- **LinkedIn**: [linkedin.com/in/jayesh-savle-99437b1b3](https://in.linkedin.com/in/jayesh-savle-99437b1b3)
- **Substack**: [substack.com/@jayeshsavle](https://substack.com/@jayeshsavle)
- **Email**: learnnewskill@gmail.com
