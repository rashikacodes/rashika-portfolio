# Rashika Shah — Developer Portfolio (IDE Theme)

An IDE- and terminal-themed developer portfolio built with React, Vite, Tailwind CSS v3, Framer Motion, React Bits, `react-icons`, and Three.js / React Three Fiber.

## Project Structure

```text
src/
  animations/   # React Bits JS+TW components & 3D wireframe globe
  assets/       # Static media assets
  components/   # Navbar (Dock + mobile menu), Footer, CodeWindowCard, SectionHeading
  data/         # personal.js, projects.js, skills.js, experience.js, achievements.js
  hooks/        # useReducedMotion.js, useIsTouchDevice.js
  sections/     # Hero, About, Education, Experience, Projects, Skills, CodingProfiles, Achievements, ResumeSection, Contact
  App.jsx
  main.jsx
  index.css
public/
  favicon.svg
  resume.pdf
```

## Run Locally

```bash
npm install
npm run dev
```

The dev server starts on `http://localhost:3000`.

## Build

```bash
npm run build
npm run preview
```
