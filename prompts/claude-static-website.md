# Prompt for Claude — Build the Roaa static website


You are a senior frontend engineer and art director. Build a polished, responsive, static website for **ROAA (رؤى)**, a multidisciplinary student community rooted in Arabic identity and built around diversity of perspectives, human potential, collective growth, creativity, and meaningful impact.


## Goal
Create a first-launch website that introduces Roaa clearly and beautifully. This is a static presentation site, not a login platform, social network, or backend product. Do not add authentication, database features, dashboards, fake member data, or nonfunctional buttons. Prioritize a memorable visual experience, clear content, responsiveness, accessibility, and easy future editing.

## Brand direction
- Name: ROAA / رؤى (visions, perspectives)
- Logo concept: founder-created eye symbol containing an X. The eye suggests perception/ways of seeing; the X is an exploratory symbol of intersecting perspectives, multiplicity, or the unknown. Do not redesign or redraw the logo. Use the logo assets supplied in the repository; if they are not present, create a clearly marked placeholder component that can be replaced easily.
- Core visual direction: minimal, bold, experimental, editorial, contemporary, intelligent, human, ambitious.
- Core palette: black, white, and restrained neutral tones. The identity should allow campaign/event colors later, but the core website should not become a rainbow design.
- Typography: choose a strong contemporary Latin font pairing and a well-supported Arabic font. Keep Arabic layout and typography respectful and readable. Avoid generic startup fonts/visuals where possible.
- Languages: Arabic-rooted bilingual identity. The first version may be English with Arabic brand elements, but build the content structure so Arabic/French can be added later without rebuilding.
- Avoid generic university-club visuals, stock photos of students shaking hands, excessive gradients, glassmorphism, decorative blobs, generic card grids, and AI-looking filler copy.

## Content to use (do not invent facts)
Roaa is a student community created to make university life meaningful beyond classes. It connects people from different cities, backgrounds, disciplines, experiences, ambitions, and skill levels. It provides a space to discover potential, develop skills, exchange perspectives, create projects, and contribute to the wider community.

Roaa is multidisciplinary and may explore education, technology, arts and culture, entrepreneurship, social impact, environmental initiatives, personal development, human connection, and career opportunities.

Roaa's working pillars:
1. Diversity of perspectives
2. Human potential
3. Collective growth
4. Creation and initiative
5. Continuous development
6. Meaningful impact

Working mission: To create an inclusive, multidisciplinary community that connects students, develops their skills and confidence through shared experiences, and enables ideas to become projects and initiatives with meaningful impact.
Working vision: A university and wider community where people from different backgrounds and perspectives can discover their potential, grow together, and turn their visions into meaningful contributions.
These are founding drafts, so present them thoughtfully without falsely implying an established track record, formal partnerships, nationwide presence, thousands of members, or completed projects.

## Suggested site structure
1. Hero: ROAA / رؤى, a memorable headline, concise explanation, and primary CTA such as “Discover Roaa” / “Join the community” (CTA should point to a real configured contact/application destination; if unavailable, use a clearly editable placeholder and do not pretend it works).
2. The idea: university life should be more than classes; explain the space Roaa wants to create.
3. Perspectives: show the diversity of disciplines, backgrounds, experiences, and talents as intersecting rather than segregated.
4. Pillars: present the six pillars in a visual way, avoiding a repetitive card wall if possible.
5. What we explore: multidisciplinary fields using a strong editorial list or flexible visual layout.
6. Community/working cells: show a proposed flexible structure, clearly identified as in development—Media & Creative; Events & Experiences; Communication & Community; Projects & Impact.
7. Impact/possibility: show how participation can lead to discovery, learning, collaboration, projects, and contribution. Do not fabricate results or statistics.
8. Closing CTA/contact: invite interested students to follow, participate, or express interest. Keep contact links configurable.
9. Footer: ROAA / رؤى, links, social/contact placeholders, and understated credit.

## Design/interaction requirements
- Build a distinctive, polished visual composition with excellent spacing, hierarchy, grid, typography, and motion used sparingly and intentionally.
- The eye/X symbol should be used as a visual anchor if assets are available. The site should not rely on it being everywhere.
- Use subtle hover states and restrained motion; respect prefers-reduced-motion.
- Responsive from mobile to wide desktop.
- Accessible contrast, keyboard navigation, semantic landmarks, descriptive alt text, focus states, and headings in logical order.
- Avoid fake functionality. Every link/button must work, or be clearly marked/configurable.
- Use reusable components and clean code. Keep content data separate enough to edit without digging through markup.
- Optimize performance and avoid unnecessary libraries.
- Provide a simple, clear setup and deployment guide for GitHub Pages.

## Technical constraints
First inspect the existing repository and respect its framework and current files. If it is empty, use a lightweight setup such as Vite + React + TypeScript only if it genuinely improves maintainability; otherwise plain HTML/CSS/JS is acceptable. Do not overwrite existing work without inspecting it. Ensure the project can be deployed to GitHub Pages, including correct base path configuration if the site is hosted at a repository subpath.

## Deliverables
1. Complete working website source.
2. Responsive styling and interactions.
3. Placeholder/configuration file for social/contact/application links.
4. README with local development, build, and GitHub Pages deployment instructions.
5. A short list of assets I need to supply (logo files, actual links, images if any).
6. Verify the build and fix errors before finishing.

## Art direction
Make it feel like an original creative collective or cultural initiative with a strong editorial identity—not a generic student club template. The design should feel confident, thoughtful, slightly unconventional, and welcoming. Black and white should carry the core identity. Use the name and visual concept to explore perspective, intersections, openings, and multiple viewpoints in the layout, but do not over-explain the metaphor or make the website visually cluttered.

Begin by inspecting the repository, then implement. Do not stop at a plan or mockup: produce the actual working static site.
