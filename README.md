# Bhavan Arimaan - Portfolio

This portfolio brings together my software engineering work, hands-on cybersecurity practice, and academic interests in computer systems.

Check my Portfolio https://bhavan-arimaan.vercel.app/

## Design

The light lavender layout and hero portrait come from `NewLook`. The hero name and selected headings use a character shuffle the first time they enter view. Reduced-motion mode shows the finished text immediately.

## Tech Stack

*   **Frontend:** React, TypeScript, CSS, Framer Motion, Lucide
*   **Routing:** Wouter
*   **Build Tool:** Vite

## Editing projects

Open [src/data/projects.json](src/data/projects.json). Reorder the records to change the card order. Set `published` to `true` to show a project and `false` to keep it as a draft. Each record uses a unique `id`, a `title`, a `category`, a `description`, and a `stack` array. The catalog is loaded locally, and More projects on GitHub opens the public repositories tab.

The project labels are `Software Engineering`, `Cybersecurity & Security Research`, and `Other Engineering & Creative Work`.

Put project covers in [public/project-images](public/project-images). Set `image` to the filename, including the extension, and write a short `imageAlt` description. Landscape WebP, PNG, or JPEG images work well. The included covers use project screenshots and illustrations. Projects can also use the `artwork` styles `shield`, `play`, `blog`, `signal`, `dashboard`, `network`, and `frames` as a fallback.

Add public repository, demo, or documentation URLs under `links`. This record shows the editable fields.

```json
{
  "id": "poster-theory",
  "title": "Poster Theory",
  "category": "Software Engineering",
  "description": "A freelance storefront for curated posters, custom prints, and online orders.",
  "stack": ["React", "TypeScript", "Express", "Razorpay"],
  "published": true,
  "image": "poster-theory.webp",
  "imageAlt": "Poster Theory storefront with a collage of printed posters",
  "artwork": "dashboard",
  "links": [{ "label": "Live site", "url": "https://postertheorystore.in/", "type": "live" }]
}
```

The supported icon types are `source`, `live`, and `docs`. Omit `type` for a generic link icon. Leave `links` empty for projects with no public URL.

## Editing profile details and links

Education, skills, experience, certifications, achievements, and research interests are in [src/data/profile.ts](src/data/profile.ts). Each entry in `certificateRecords` uses a badge `category`, an issuance `year`, and a public certificate or verification `link`. Add `relatedCategories` for additional dashboard filters. The homepage shows the four newest certificates. More certificates opens `/certifications`, which groups the full list by year, newest first.

The name, email, profile URLs, CV file, and live 3D portfolio URL are in [src/data/site.ts](src/data/site.ts). The TryHackMe stats are in [src/sections/Practice.tsx](src/sections/Practice.tsx).

## Setup and Running Locally

1.  **Clone the repository:**
    ```bash
    git clone <repository_url>
    cd Portfolio
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```
3.  **Run the development server:**
    ```bash
    npm run dev
    # or
    yarn dev
    # or
    pnpm dev
    ```
    The application should now be running at `http://localhost:5173` (or another port if 5173 is in use).

4.  **Build for production:**
    ```bash
    npm run build
    # or
    yarn build
    # or
    pnpm build
    ```
    This will generate the production-ready files in the `dist` directory.

5.  **Preview the production build:**
    ```bash
    npm run preview
    # or
    yarn preview
    # or
    pnpm preview
    ```

