import { Download, Github, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { useLanguage } from "../i18n/language";

const linkLabels = { demo: "demo", caseStudy: "case study", repo: "repo" } as const;

// Résumé lines that start with a project name get that project's links.
function projectLinks(item: string) {
  const project = projects.find(({ name }) => item.startsWith(`${name}:`));
  return project?.links.map((link) => (
    <a className="resume-project-link" href={link.href} key={link.href} target="_blank" rel="noreferrer">
      {linkLabels[link.type]}
    </a>
  ));
}

export function ResumePage() {
  const { language } = useLanguage();
  const resume = profile.resume[language];

  return (
    <article className="resume-page" aria-label={resume.title}>
      <header className="resume-header">
        <div>
          <h1>{resume.title}</h1>
          <h2>{profile.name}</h2>
          <p>{profile.hero[language].role}</p>
          <p className="resume-subtitle">{resume.subtitle}</p>
          <a className="button button-primary resume-download" href="/helber-soares-resume.pdf" download>
            <Download aria-hidden="true" size={16} />
            {language === "en" ? "Download PDF" : "Baixar PDF (inglês)"}
          </a>
        </div>
        <address className="resume-contact">
          <a href={`mailto:${profile.contact.email}`}>
            <Mail aria-hidden="true" size={16} />
            {profile.contact.email}
          </a>
          <a href={`tel:${profile.contact.phone.replace(/\D/g, "")}`}>
            <Phone aria-hidden="true" size={16} />
            {profile.contact.phone}
          </a>
          <a href={profile.contact.github.href}>
            <Github aria-hidden="true" size={16} />
            {profile.contact.github.label}
          </a>
          <a href={profile.contact.linkedin.href}>
            <Linkedin aria-hidden="true" size={16} />
            {profile.contact.linkedin.label}
          </a>
        </address>
      </header>

      <div className="resume-availability">
        {profile.availability[language].map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>

      {resume.sections.map((section) => (
        <section className="resume-section" key={section.title}>
          <h3>{section.title}</h3>
          <ul className={section.items.some((item) => typeof item !== "string") ? "resume-jobs" : undefined}>
            {section.items.map((item) =>
              typeof item === "string" ? (
                <li key={item}>
                  {item}
                  {projectLinks(item)}
                </li>
              ) : (
                <li key={item.role}>
                  <div className="resume-job-heading">
                    <strong>{item.role}</strong>
                    <span>{item.period}</span>
                  </div>
                  <ul>
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </li>
              )
            )}
          </ul>
        </section>
      ))}
    </article>
  );
}
