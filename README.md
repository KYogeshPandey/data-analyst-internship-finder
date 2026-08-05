# InternScout — Data Analyst Internship Finder

InternScout is a responsive Boolean search generator and company-name extractor built for students and freshers looking for data analyst internships.

**Live demo:** [data-analyst-internship-finder.yogeshhpandey2004.chatgpt.site](https://data-analyst-internship-finder.yogeshhpandey2004.chatgpt.site)

## Features

- Generate targeted Boolean searches for Google, LinkedIn Jobs and startup ATS platforms.
- Filter by role, skill, location, work mode, company type and posting freshness.
- Search startup career pages hosted on Lever, Greenhouse and Ashby.
- Extract company names from pasted job-search text.
- Clean and deduplicate extracted company names in the browser.
- Copy a CSV-compatible company list.
- Open a direct career search for every extracted company.
- Responsive layout for desktop and mobile.

## Tech stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4 and custom CSS
- Vite

## Run locally

### Prerequisites

- Node.js 20.9 or newer
- npm

### Installation

```bash
git clone https://github.com/KYogeshPandey/data-analyst-internship-finder.git
cd data-analyst-internship-finder
npm install
npm run dev
```

Open the local URL shown in the terminal.

### Production build

```bash
npm run build
npm run start
```

No API key or environment variable is required.

## How it works

1. The selected roles and filters are converted into Boolean search expressions.
2. Search buttons open live results on Google, LinkedIn or startup career platforms.
3. The user pastes visible search-result text into the extractor.
4. Client-side pattern matching cleans and deduplicates likely company names.

## Important limitation

InternScout does **not** scrape Google or LinkedIn and does not maintain a live jobs database. It generates search URLs and processes text supplied by the user. Always verify that a role is active on the company's official careers page before applying.

## Project structure

```text
app/
  globals.css       Responsive styling
  layout.tsx        Page metadata and root layout
  page.tsx          Search builder and company extractor
public/             Static assets
package.json        Dependencies and scripts
next.config.ts      Next.js configuration
```

## Suggested GitHub topics

`data-analyst` `internship-finder` `job-search` `boolean-search` `nextjs` `react` `typescript` `portfolio-project`

## License

This project is available under the [MIT License](LICENSE).
