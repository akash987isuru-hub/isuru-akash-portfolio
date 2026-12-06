# Isuru Akash — Developer Portfolio

A redesigned white, orange and black portfolio built with React, Vite, Tailwind CSS, React Icons and EmailJS. Includes responsive layouts, a skippable animated intro, project showcase and filters, categorized skills, education and training, downloadable CV, and a contact form.

## Run locally (Windows PowerShell / VS Code)

Use Node.js 20.19+ or 22 LTS and npm. Open this folder, then run:

```powershell
npm install
npm run dev
```

Open the localhost URL printed by Vite (normally `http://localhost:5173`).

```powershell
npm run build
npm run preview
```

A fresh npm install generates a package-lock.json; commit that generated file with the source. The original lockfile was removed because the dependency set changed and the packaging environment could not reach the npm registry.

## Contact form

Copy `.env.example` to `.env.local` and set your existing EmailJS service ID, template ID and public key. Do not place private API keys in frontend code. Follow `EMAILJS_SETUP.md` for template settings. Without credentials the form opens an email draft, not an automatic message. With valid credentials it sends through EmailJS and shows confirmation only after the service reports success. For Vercel, set these variables in Project Settings and redeploy.

## Deployment (Vercel)

Import the GitHub repository, select Vite, use `npm install` as install command, `npm run build` as build command, and `dist` as output directory. Add EmailJS environment variables if direct sending is needed. Replace the old tracked project files (including old `src` files) with these files; keep your own `.git` directory and local environment values.

## Content and assets

- Project content: `src/data/projects.js` (six repositories provided by the owner).
- Main sections: `src/App.jsx`.
- Skills and contact: `src/sections/Skills.jsx`, `src/sections/Contact.jsx`.
- Theme and responsive layout: `src/App.css`, `src/index.css`, section CSS, `tailwind.config.js`.
- CV: `public/Isuru_Akash_CV.pdf` (updated, text-based PDF).
- Artwork: `public/images/`. Project concept artwork is illustrative rather than actual application screenshots; the UI labels it accordingly. The Datheon asset is a workflow illustration. The profile uses the previously generated portfolio-matching portrait.

The degree is listed without guessing an awarding university or exact award title. The internship is identified as project training rather than employment. No fake metrics or project demo URLs are included.

## Verification status

Source JSX syntax, local imports, CSS parsing and referenced assets checked in the packaging environment. A real npm install/Vite production build and live EmailJS delivery require network access and valid credentials; those could not be verified here. Run `npm install` and `npm run build` locally before deploying.
