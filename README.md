# Internship Finder

Internship Finder is a responsive Boolean search generator and company-name extractor for students and freshers searching internships across any field.

**Live demo:** [data-analyst-internship-finder.yogeshhpandey2004.chatgpt.site](https://data-analyst-internship-finder.yogeshhpandey2004.chatgpt.site)

## Features

- Search software, data, marketing, finance, HR, design, operations, cybersecurity, content and custom internship roles.
- Add custom roles and skills for any career field.
- Filter by location, work mode, company type and posting freshness.
- Generate targeted Google, LinkedIn Jobs and startup ATS searches.
- Extract, clean and deduplicate company names from pasted search-result text.
- Copy a CSV-compatible company list and open direct company career searches.
- Responsive design for desktop and mobile.
- No login or API key required.

## Tech stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4 and custom CSS

## Run locally

### Prerequisites

- Node.js 22.13 or newer
- npm

### Installation

```bash
git clone https://github.com/KYogeshPandey/internship-finder.git
cd internship-finder
npm install
npm run dev
```

Open the local URL shown in the terminal.

### Production build

```bash
npm run build
npm run start
```

## How it works

1. Selected roles, skills and filters are converted into Boolean search expressions.
2. Search buttons open live results on Google, LinkedIn or startup career platforms.
3. The user pastes visible result text into the company extractor.
4. Client-side pattern matching cleans and deduplicates likely company names.

## Important limitation

Internship Finder does **not** scrape Google or LinkedIn and does not maintain a live jobs database. It generates search URLs and processes user-supplied text. Always verify openings on official company career pages.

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

`internship-finder` `job-search` `boolean-search` `students` `freshers` `nextjs` `react` `typescript` `portfolio-project`

## License

This project is available under the [MIT License](LICENSE).
