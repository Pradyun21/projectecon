import type { Metadata } from "next";
import Link from "next/link";
import { EmojiGlyph } from "../components/EmojiGlyph";
import { PageIntro, Reveal } from "../components/SiteShell";
import { projects } from "../data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore a consent-based selection of Project Econ case studies.",
};

export default function Work() {
  return <>
    <PageIntro
      eyebrow="Projects"
      title="Economic analysis, clearly documented."
      text="This page presents a selection of our work, not our full client portfolio. Case studies are published only with the participating business’s explicit consent."
    />
    <section className="section work-section">
      <div className="container work-layout">
        <Reveal className="project-privacy">
          <div className="project-privacy-icon" aria-hidden="true"><EmojiGlyph emoji="🔒" /></div>
          <div>
            <p className="eyebrow">Partner privacy</p>
            <p>To respect the privacy and confidentiality of our business partners, ProjectEcon only publicly showcases projects with the explicit consent of the businesses involved. All published case studies exclude sensitive and proprietary information.</p>
          </div>
        </Reveal>

        {projects.length > 0 ? <div className="project-list">
          {projects.map((project, index) => <Reveal className="project-card" key={project.slug}>
            <article aria-labelledby={`${project.slug}-title`}>
              <header className="project-card-head">
                <div>
                  <p className="eyebrow">Case study {String(index + 1).padStart(2, "0")}</p>
                  <h2 id={`${project.slug}-title`}>{project.name}</h2>
                </div>
                <div className="project-tags" aria-label="Business details">
                  <span>{project.industry}</span>
                  <span>{project.location}</span>
                </div>
              </header>

              <div className="project-summary-grid">
                <section>
                  <h3>Business overview</h3>
                  <p>{project.overview}</p>
                </section>
                <section>
                  <h3>Business challenge</h3>
                  <p>{project.challenge}</p>
                </section>
              </div>

              <section className="project-analysis">
                <p className="eyebrow">Our analysis</p>
                <p>{project.analysis}</p>
              </section>

              <div className="project-outcomes-grid">
                <section>
                  <h3>Key findings</h3>
                  <ul>{project.findings.map(finding => <li key={finding}>{finding}</li>)}</ul>
                </section>
                <section>
                  <h3>Our recommendations</h3>
                  <p>{project.recommendations}</p>
                </section>
              </div>
            </article>
          </Reveal>)}
        </div> : <Reveal className="empty-card work-empty">
          <div className="empty-icon" aria-hidden="true"><EmojiGlyph emoji="📁" /></div>
          <p className="eyebrow">Case studies in review</p>
          <h2>Public case studies are being prepared.</h2>
          <p>We are preparing concise project summaries and will add each one after the participating business confirms publication consent.</p>
          <Link className="button" href="/work-with-us">Discuss a business challenge <EmojiGlyph emoji="➡️" /></Link>
        </Reveal>}
      </div>
    </section>
  </>;
}
