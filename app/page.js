import { getContent } from "../lib/content";
import { dateText, isCurrent, safeUrl, techChips } from "../lib/format";
import { SITE, DEFAULT_HERO } from "../lib/site";
import Projects from "../components/Projects";
import HeroBg from "../components/HeroBg";
import Logo from "../components/Logo";

// Rebuilt at most once a minute, and instantly after any change in /admin.
export const revalidate = 60;

// The "hero" entry from /admin is a list of "label: value" lines.
// Lines starting with "$" (old terminal-style commands) are skipped.
function facts(content) {
  return String(content || "")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("$"))
    .map((l) => {
      const m = l.match(/^([^:]+):\s*(.*)$/);
      return m ? [m[1].trim(), m[2].trim()] : ["", l];
    })
    .filter(([k]) => k.toLowerCase() !== "name");
}

// Small inline icons for the hero buttons.
const ICONS = {
  github: (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path fill="currentColor" d="M0 1.15C0 .52.52 0 1.18 0h13.64C15.48 0 16 .52 16 1.15v13.7c0 .63-.52 1.15-1.18 1.15H1.18C.52 16 0 15.48 0 14.85V1.15Zm4.94 12.24V6.17H2.542v7.22H4.94ZM3.74 5.18c.84 0 1.36-.55 1.36-1.25-.02-.71-.52-1.25-1.34-1.25-.82 0-1.36.54-1.36 1.25 0 .7.52 1.25 1.32 1.25h.02Zm4.9 8.21V9.36c0-.22.02-.43.08-.59.17-.43.57-.88 1.23-.88.87 0 1.21.66 1.21 1.63v3.87h2.4V9.25c0-2.22-1.18-3.25-2.76-3.25-1.27 0-1.84.7-2.16 1.19v.03h-.02l.02-.03V6.17h-2.4c.03.68 0 7.22 0 7.22h2.4Z" />
    </svg>
  ),
  resume: (
    <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.5 1.5H4a1.5 1.5 0 0 0-1.5 1.5v10A1.5 1.5 0 0 0 4 14.5h8a1.5 1.5 0 0 0 1.5-1.5V5.5l-4-4Z" />
      <path d="M9.5 1.5v4h4M5.5 8.5h5M5.5 11h3.5" />
    </svg>
  ),
};

function Timeline({ items, title, sub, seeking }) {
  return (
    <div className="tl">
      {seeking ? (
        <div className="item seek">
          <div className="when"><span className="live" /> Now</div>
          <div>
            <h3>{seeking.title}</h3>
            {seeking.detail ? <p>{seeking.detail}</p> : null}
            <a className="seek-cta" href="#contact">Get in touch →</a>
          </div>
        </div>
      ) : null}
      {items.map((d) => (
        <div key={d.id} className={"item" + (isCurrent(d) ? " now" : "")}>
          <div className="when">{dateText(d)}</div>
          <div className="row">
            <Logo logo={d.logo} name={d[sub]} />
            <div>
            <h3>
              {d[title]}
              {isCurrent(d) ? <span className="tag">Current</span> : null}
            </h3>
            <div className="sub">{d[sub]}</div>
            {d.detail ? <p>{d.detail}</p> : null}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default async function Home() {
  const c = await getContent();
  const hero = c.hero[0] || DEFAULT_HERO;
  const list = facts(hero.content);

  return (
    <>
      <nav>
        <div>
          <a className="logo" href="#home">{SITE.name}</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          {c.opensource.length ? <a href="#opensource">Open source</a> : null}
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>
        <section id="home" className="hero">
          <HeroBg />
          <h1>{SITE.name}</h1>
          <p className="role">{SITE.role}</p>
          <p className="b">{SITE.summary}</p>

          {list.length ? (
            <dl className="facts">
              {list.map(([k, v], i) => (
                <div key={i} style={{ display: "contents" }}>
                  <dt>{k ? k[0].toUpperCase() + k.slice(1) : ""}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          <div className="btns">
            <a className="btn p" href="#projects">View projects</a>
            <a className="btn ic" href={SITE.resume}>{ICONS.resume}Resume</a>
            <a className="btn ic" href={SITE.github}>{ICONS.github}GitHub</a>
            <a className="btn ic" href={SITE.linkedin}>{ICONS.linkedin}LinkedIn</a>
          </div>
        </section>

        <section id="experience">
          <h2>Experience</h2>
          <Timeline items={c.work} title="role" sub="company" seeking={SITE.seeking} />
        </section>

        <section id="education">
          <h2>Education</h2>
          <Timeline items={c.education} title="program" sub="school" />
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <div className="skills">
            {c.skills.map((s) => (
              <span key={s.id} className="chip">{s.name}</span>
            ))}
          </div>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <Projects projects={c.projects} />
          <p className="more">
            <a href={SITE.github}>More on GitHub →</a>
          </p>
        </section>

        {c.opensource.length ? (
          <section id="opensource">
            <h2>Open source</h2>
            <div className="oss">
              {c.opensource.map((o) => {
                const st = (o.status || "").trim();
                const cls = /merged/i.test(st) ? "merged" : /open/i.test(st) ? "open" : "wip";
                const org = (o.repo || "").match(/github\.com\/([^/]+)/i)?.[1];
                return (
                  <div key={o.id} className="os">
                    <Logo logo={org ? `https://github.com/${org}.png` : ""} name={o.project} />
                    <div className="osb">
                      <div className="osh">
                        {safeUrl(o.repo) ? (
                          <a className="osp" href={safeUrl(o.repo)} target="_blank" rel="noopener noreferrer">{o.project}</a>
                        ) : (
                          <span className="osp">{o.project}</span>
                        )}
                        {st ? <span className={"st " + cls}>{st}</span> : null}
                      </div>
                      <div className="osc">{o.contribution}</div>
                      {o.detail ? <p>{o.detail}</p> : null}
                      <div className="osf">
                        {techChips(o.tech).map((t) => <span key={t}>{t}</span>)}
                        {safeUrl(o.link) ? (
                          <a href={safeUrl(o.link)} target="_blank" rel="noopener noreferrer">View PR ↗</a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ) : null}

        <section id="contact" className="contact">
          <h2>Contact</h2>
          <p><span>Email</span><a href={"mailto:" + SITE.email}>{SITE.email}</a></p>
          <p><span>GitHub</span><a href={SITE.github}>{SITE.github.replace("https://", "")}</a></p>
          <p><span>LinkedIn</span><a href={SITE.linkedin}>{SITE.linkedin.replace("https://www.", "").replace(/\/$/, "")}</a></p>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {SITE.name}</footer>
    </>
  );
}
