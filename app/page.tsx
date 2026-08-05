"use client";

import { useMemo, useState } from "react";

const roleOptions = [
  "Software Engineer Intern",
  "Data Analyst Intern",
  "Business Analyst Intern",
  "Data Science Intern",
  "Marketing Intern",
  "Finance Intern",
  "HR Intern",
  "UI/UX Design Intern",
  "Operations Intern",
  "Cybersecurity Intern",
  "Content Writing Intern",
];

const skillOptions = ["Excel", "Communication", "Python", "SQL", "JavaScript", "Figma", "Digital Marketing", "Finance"];

const noise = new Set([
  "linkedin", "google", "jobs", "job", "india", "internship", "internships",
  "data analyst", "data analyst intern", "business analyst intern", "analytics intern",
  "apply", "apply now", "actively hiring", "promoted", "easy apply", "new", "remote",
]);

function titleCase(value: string) {
  return value
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function extractCompanies(raw: string) {
  const candidates: string[] = [];
  const lines = raw.split(/\n+/).map((line) => line.trim()).filter(Boolean);

  for (const line of lines) {
    const clean = line
      .replace(/^[-•·|\s]+|[-•·|\s]+$/g, "")
      .replace(/\s+\d+[dhw]\s*$/i, "")
      .trim();

    const patterns = [
      /(?:at|@)\s+([A-Z][A-Za-z0-9&.'’+\- ]{1,55})(?:\s*[|·—-]|$)/,
      /^([A-Z][A-Za-z0-9&.'’+\- ]{1,55})\s+(?:is hiring|hiring for)/i,
      /^([A-Z][A-Za-z0-9&.'’+\- ]{1,55})\s*[|·—]\s*(?:LinkedIn|India|Remote|[A-Z][a-z]+(?:,\s*[A-Z][a-z]+)?)/,
    ];

    let matched = false;
    for (const pattern of patterns) {
      const match = clean.match(pattern);
      if (match?.[1]) {
        candidates.push(match[1]);
        matched = true;
        break;
      }
    }

    if (!matched && clean.length >= 2 && clean.length <= 55 && !/[?:]/.test(clean)) {
      const lower = clean.toLowerCase();
      const roleLike = /(analyst|engineer|developer|designer|marketing|finance|human resources|operations|sales|content|writer|cybersecurity|product|intern|internship|hiring|opening|vacancy|experience|salary|applicant|week ago|day ago|month ago)/i.test(clean);
      const locationLike = /^(india|delhi|new delhi|noida|gurugram|gurgaon|bengaluru|bangalore|mumbai|pune|hyderabad|chennai|kolkata|remote)$/i.test(clean);
      if (!noise.has(lower) && !roleLike && !locationLike && /[A-Za-z]/.test(clean)) candidates.push(clean);
    }
  }

  const seen = new Set<string>();
  return candidates
    .map((name) => name.replace(/\s+(Pvt\.?\s*Ltd\.?|Private Limited|Careers|Jobs)$/i, "").trim())
    .filter((name) => name.length > 1)
    .filter((name) => {
      const key = name.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map(titleCase);
}

export default function Home() {
  const [roles, setRoles] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [customRole, setCustomRole] = useState("");
  const [customSkill, setCustomSkill] = useState("");
  const [location, setLocation] = useState("India");
  const [workMode, setWorkMode] = useState("Any mode");
  const [companyType, setCompanyType] = useState("All companies");
  const [freshness, setFreshness] = useState("Past week");
  const [pastedText, setPastedText] = useState("");
  const [companies, setCompanies] = useState<string[]>([]);
  const [copied, setCopied] = useState("");

  const terms = useMemo(() => {
    const selectedRoles = [...roles, customRole.trim()].filter(Boolean);
    const selectedSkills = [...skills, customSkill.trim()].filter(Boolean);
    const rolePart = selectedRoles.length ? `(${selectedRoles.map((r) => `\"${r}\"`).join(" OR ")})` : `(intern OR internship)`;
    const skillPart = selectedSkills.length ? `(${selectedSkills.map((s) => `\"${s}\"`).join(" OR ")})` : "";
    const modePart = workMode === "Remote only" ? `(remote OR \"work from home\")` : workMode === "Hybrid" ? "hybrid" : "";
    const typePart = companyType === "Startups" ? `(startup OR \"early stage\" OR \"venture backed\")` : companyType === "Large companies" ? `(MNC OR enterprise OR \"Fortune 500\")` : "";
    return [rolePart, skillPart, modePart, typePart, `\"${location}\"`, `-course -training -certificate -senior -manager`].filter(Boolean).join(" ");
  }, [roles, skills, customRole, customSkill, workMode, companyType, location]);

  const googleQuery = `${terms} (hiring OR opening OR vacancy OR careers)`;
  const linkedInXray = `site:linkedin.com/jobs/view ${terms}`;
  const careerPageQuery = `${terms} (site:jobs.lever.co OR site:boards.greenhouse.io OR site:jobs.ashbyhq.com OR inurl:careers)`;
  const timeParam = freshness === "Past 24 hours" ? "qdr:d" : freshness === "Past month" ? "qdr:m" : "qdr:w";
  const linkedInTime = freshness === "Past 24 hours" ? "r86400" : freshness === "Past month" ? "r2592000" : "r604800";

  const googleUrl = (query: string) => `https://www.google.com/search?q=${encodeURIComponent(query)}&tbs=${timeParam}`;
  const selectedRoleTerms = [...roles, customRole.trim()].filter(Boolean);
  const linkedInUrl = `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(selectedRoleTerms.join(" OR ") || "internship")}&location=${encodeURIComponent(location)}&f_TPR=${linkedInTime}&f_E=1%2C2`;

  function toggle(value: string, list: string[], setter: (value: string[]) => void) {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  }

  async function copyText(label: string, value: string) {
    await navigator.clipboard.writeText(value);
    setCopied(label);
    window.setTimeout(() => setCopied(""), 1600);
  }

  function runExtraction() {
    setCompanies(extractCompanies(pastedText));
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Internship Finder home">
          <span className="brandMark">IF</span>
          <span>Internship Finder</span>
        </a>
        <nav aria-label="Page navigation">
          <a href="#builder">Search builder</a>
          <a href="#extractor">Company extractor</a>
        </nav>
        <a className="ghostButton small" href="#how-it-works">How it works</a>
      </header>

      <section className="hero" id="top">
        <div className="eyebrow"><span className="liveDot" /> Built for internships across every field</div>
        <h1>Find your internship.<br /><em>Skip the scrolling.</em></h1>
        <p>Search internships across technology, data, finance, marketing, design and more—then turn messy results into a clean company list.</p>
        <div className="heroActions">
          <a className="primaryButton" href="#builder">Build my search <span>→</span></a>
          <a className="textLink" href="#extractor">I already have results <span>↓</span></a>
        </div>
        <div className="trustRow" aria-label="Tool benefits">
          <span>✓ No login required</span><span>✓ No API key</span><span>✓ Free to use</span>
        </div>
      </section>

      <section className="builderSection" id="builder">
        <div className="sectionIntro">
          <span className="stepNo">01</span>
          <div><p className="kicker">Build your search</p><h2>Tell us what you’re looking for</h2><p>Choose your target roles and filters. Your Boolean searches update instantly.</p></div>
        </div>

        <div className="builderGrid">
          <div className="filterCard">
            <div className="fieldGroup">
              <div className="fieldLabel"><label>Target roles</label><span>Leave blank for all internships</span></div>
              <div className="chips">
                {roleOptions.map((role) => <button key={role} className={roles.includes(role) ? "chip active" : "chip"} onClick={() => toggle(role, roles, setRoles)}>{roles.includes(role) ? "✓ " : "+ "}{role}</button>)}
              </div>
            </div>

            <div className="fieldGroup">
              <div className="fieldLabel"><label>Skills to match</label><span>Optional</span></div>
              <div className="chips compact">
                {skillOptions.map((skill) => <button key={skill} className={skills.includes(skill) ? "chip active" : "chip"} onClick={() => toggle(skill, skills, setSkills)}>{skills.includes(skill) ? "✓ " : "+ "}{skill}</button>)}
              </div>
            </div>

            <div className="selectGrid">
              <label>Custom role<input value={customRole} onChange={(e) => setCustomRole(e.target.value)} placeholder="e.g. Legal Intern" /></label>
              <label>Custom skill<input value={customSkill} onChange={(e) => setCustomSkill(e.target.value)} placeholder="e.g. AutoCAD" /></label>
              <label>Location<input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="India, Delhi NCR..." /></label>
              <label>Work mode<select value={workMode} onChange={(e) => setWorkMode(e.target.value)}><option>Any mode</option><option>Remote only</option><option>Hybrid</option></select></label>
              <label>Company type<select value={companyType} onChange={(e) => setCompanyType(e.target.value)}><option>All companies</option><option>Startups</option><option>Large companies</option></select></label>
              <label>Posted within<select value={freshness} onChange={(e) => setFreshness(e.target.value)}><option>Past 24 hours</option><option>Past week</option><option>Past month</option></select></label>
            </div>
          </div>

          <aside className="summaryCard">
            <div className="summaryHead"><span>Your search</span><span className="readyBadge">Ready</span></div>
            <div className="summaryItem"><small>ROLES</small><strong>{roles.length + (customRole.trim() ? 1 : 0) || "All"} selected</strong><p>{[...roles, customRole.trim()].filter(Boolean).slice(0, 3).join(", ") || "All internships"}{roles.length + (customRole.trim() ? 1 : 0) > 3 ? ` +${roles.length + (customRole.trim() ? 1 : 0) - 3}` : ""}</p></div>
            <div className="summaryItem"><small>LOCATION</small><strong>{location || "India"}</strong><p>{workMode} · {freshness}</p></div>
            <div className="summaryItem"><small>COMPANY FOCUS</small><strong>{companyType}</strong><p>{[...skills, customSkill.trim()].filter(Boolean).join(" · ") || "No required skill"}</p></div>
            <a className="primaryButton full" href="#searches">Generate searches <span>↓</span></a>
          </aside>
        </div>
      </section>

      <section className="resultsSection" id="searches">
        <div className="sectionIntro light">
          <span className="stepNo">02</span>
          <div><p className="kicker">Open live results</p><h2>Your searches are ready</h2><p>Open a search, review the jobs, then paste the result text into the extractor below.</p></div>
        </div>

        <div className="searchCards">
          <SearchCard platform="Google" title="Broad hiring search" description="Best for jobs, career pages and recent hiring posts across the web." query={googleQuery} href={googleUrl(googleQuery)} onCopy={() => copyText("google", googleQuery)} copied={copied === "google"} accent="blue" />
          <SearchCard platform="LinkedIn" title="LinkedIn Jobs" description="Opens LinkedIn Jobs with internship and entry-level filters applied." query={linkedInXray} href={linkedInUrl} onCopy={() => copyText("linkedin", linkedInXray)} copied={copied === "linkedin"} accent="navy" />
          <SearchCard platform="Startup ATS" title="Direct career pages" description="Searches Lever, Greenhouse and Ashby job pages—useful for startup openings." query={careerPageQuery} href={googleUrl(careerPageQuery)} onCopy={() => copyText("startup", careerPageQuery)} copied={copied === "startup"} accent="green" />
        </div>
      </section>

      <section className="extractorSection" id="extractor">
        <div className="sectionIntro">
          <span className="stepNo">03</span>
          <div><p className="kicker">Extract company names</p><h2>Paste results. Get a clean company list.</h2><p>Copy visible Google or LinkedIn search-result text and paste it here. We’ll remove duplicates and common noise.</p></div>
        </div>

        <div className="extractorGrid">
          <div className="pastePanel">
            <div className="panelHead"><label htmlFor="resultText">Paste search results or job text</label><button onClick={() => { setPastedText(""); setCompanies([]); }}>Clear</button></div>
            <textarea id="resultText" value={pastedText} onChange={(e) => setPastedText(e.target.value)} placeholder={'Example:\nMarketing Intern\nCompany Name · Mumbai, Maharashtra\nActively hiring\n\nSoftware Intern at Another Company | LinkedIn'} />
            <div className="pasteFooter"><span>{pastedText.length.toLocaleString()} characters</span><button className="primaryButton" onClick={runExtraction} disabled={!pastedText.trim()}>Extract companies <span>→</span></button></div>
          </div>

          <div className="companyPanel">
            <div className="panelHead"><div><label>Companies found</label><span>{companies.length} unique</span></div>{companies.length > 0 && <button onClick={() => copyText("companies", `Company\n${companies.join("\n")}`)}>{copied === "companies" ? "Copied!" : "Copy CSV"}</button>}</div>
            {companies.length ? <ol className="companyList">{companies.map((company, index) => <li key={company}><span>{String(index + 1).padStart(2, "0")}</span><strong>{company}</strong><a href={googleUrl(`\"${company}\" careers ${selectedRoleTerms[0] || "internship"}`)} target="_blank" rel="noreferrer">Check careers ↗</a></li>)}</ol> : <div className="emptyState"><div className="emptyIcon">⌕</div><strong>No companies yet</strong><p>Paste your search results on the left, then click “Extract companies”.</p></div>}
          </div>
        </div>
      </section>

      <section className="howSection" id="how-it-works">
        <p className="kicker">A better search routine</p><h2>15 minutes. Three steps.</h2>
        <div className="howGrid"><article><span>1</span><h3>Open all 3 searches</h3><p>Google finds broad results, LinkedIn finds platform listings, and ATS search catches startup career pages.</p></article><article><span>2</span><h3>Collect company names</h3><p>Paste the visible result text into the extractor and copy your deduplicated CSV list.</p></article><article><span>3</span><h3>Apply on career pages</h3><p>Verify each opening is live, tailor your resume, and apply on the company’s official careers page.</p></article></div>
      </section>

      <footer><div className="brand"><span className="brandMark">IF</span><span>Internship Finder</span></div><p>Built to make internship hunting less chaotic.</p><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}

function SearchCard({ platform, title, description, query, href, onCopy, copied, accent }: { platform: string; title: string; description: string; query: string; href: string; onCopy: () => void; copied: boolean; accent: string }) {
  return <article className={`searchCard ${accent}`}><div className="platform"><span>{platform.slice(0, 1)}</span>{platform}</div><h3>{title}</h3><p>{description}</p><div className="queryBox">{query}</div><div className="cardActions"><button onClick={onCopy}>{copied ? "Copied!" : "Copy query"}</button><a href={href} target="_blank" rel="noreferrer">Open search ↗</a></div></article>;
}
