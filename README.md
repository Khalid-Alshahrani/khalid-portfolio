# Khalid Al Shahrani — Portfolio

A personal portfolio website for Khalid Abdullah Al Shahrani, a Software Engineering graduate from King Fahd University of Petroleum & Minerals (KFUPM). It presents his background, selected projects, ERP internship experience, skills, training, and contact links.

This repository is the source for a static, single-page portfolio. The page is composed of React components and does not currently use a database, authentication, or application API.

## Project goals

- Introduce Khalid and summarize his education and interests.
- Present selected work, including AI, web, mobile, and product projects.
- Describe ERP experience and technical/business skills.
- Let visitors download the CV and reach Khalid through email or LinkedIn.
- Keep the experience responsive and easy to navigate on desktop and mobile.

## Technology

- Next.js 16 with the App Router
- React 19 and TypeScript (strict mode)
- Tailwind CSS 4
- Lucide React icons
- ESLint 9

No separate API server or database is configured. The portfolio content is currently static and is defined in the section components.

## Run locally

Use Node.js and npm, then run:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The available scripts are:

```bash
npm run dev    # Start the local development server
npm run build  # Create a production build
npm start      # Serve the production build
npm run lint   # Run ESLint
```

## Project structure

```text
src/
  app/
    layout.tsx       # Root document, fonts, and site metadata
    page.tsx         # Home page; assembles the portfolio sections
    globals.css      # Global styles and Tailwind import
  components/
    Navbar.tsx       # Fixed navigation and CV download link
    Hero.tsx         # Introduction, profile image, and social links
    About.tsx        # Short biography and highlights
    Projects.tsx     # Selected project cards and external links
    Experience.tsx   # ERP internship details
    Skills.tsx       # Skill groups
    Training.tsx     # Training and virtual work experience
    Contact.tsx      # Email, LinkedIn, and location
    Footer.tsx       # Copyright and technology note
public/
  Khalid-Alshahrani-CV.pdf  # Downloadable CV
  ...                       # Images and other static assets
```

The home page order is: navigation, hero, about, projects, experience, skills, training, contact, and footer. Navigation uses in-page section IDs such as `#about` and `#projects`.

## Where to make common changes

- **Page sections or order:** `src/app/page.tsx`
- **Section text and portfolio details:** the relevant component in `src/components/`
- **Navigation labels and CV path:** `src/components/Navbar.tsx`
- **Email, LinkedIn, and location:** `src/components/Contact.tsx`
- **Project descriptions and external URLs:** `src/components/Projects.tsx`
- **Colors, global defaults, and shared styling:** `src/app/globals.css`; most component layout and styling uses Tailwind classes inline in JSX
- **Site title, description, and root fonts:** `src/app/layout.tsx`
- **Downloadable files and images:** `public/`

## Notes for AI coding assistants

When working on this repository:

1. Read the relevant component and its surrounding page before editing. Most content and presentation currently live together in the component.
2. Keep the existing visual direction unless the requested change calls for a redesign: clean portfolio layout, white and slate surfaces, blue accents, responsive grids, and Tailwind utility classes.
3. Keep the site responsive, accessible, and consistent with the current semantic section structure. Give icon-only links accessible labels and preserve safe `target="_blank"` link attributes.
4. Use the existing TypeScript and React conventions. The `@/*` path alias points to `src/*`.
5. Check filenames under `public/` before changing asset references. At the time this README was written, `Hero.tsx` requests `/khalid-profile.png`, but that exact file is not present in the listed project assets; the repository contains `public/khalid Alshahrani.png`. Confirm which image is intended before fixing the reference or renaming files.
6. Update `src/app/layout.tsx` metadata when changing the site identity. It currently has the default “Create Next App” title and description.
7. Do not invent personal details, project capabilities, dates, or external links. Confirm content from the existing site or the project owner.

## Content and assets

The CV is served from `public/Khalid-Alshahrani-CV.pdf` and linked by the navbar. The hero profile image is rendered with Next.js `Image`. Project demonstrations and social profiles link to external services. Verify those links and any personal information before publishing changes.

