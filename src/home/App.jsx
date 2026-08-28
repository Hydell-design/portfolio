import { Globe } from "lucide-react";
import ProjectCard from "./ProjectCard.jsx";

const PROJECTS = [
  { area: "a", href: "project-1.html", gradient: "--gradient-1", eyebrow: "Web App", title: "Project One" },
  { area: "b", href: "project-2.html", gradient: "--gradient-2", eyebrow: "Mobile App", title: "Project Two" },
  { area: "c", href: "project-3.html", gradient: "--gradient-3", eyebrow: "UI/UX Design", title: "Project Three" },
  { area: "d", href: "project-4.html", gradient: "--gradient-4", eyebrow: "Open Source", title: "Project Four" },
  { area: "e", href: "project-5.html", gradient: "--gradient-5", eyebrow: "Featured Project", title: "Project Five", featured: true },
];

export default function App() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-border bg-bg">
        <div className="mx-auto flex max-w-[1100px] items-center justify-between px-8 py-4">
          <a href="index.html" className="text-xl font-bold tracking-[0.02em]">YN</a>
          <div className="flex items-center gap-8">
            <nav className="flex gap-8">
              <a href="index.html" className="font-medium text-text-muted transition-colors duration-150 hover:text-accent">Home</a>
              <a href="about.html" className="font-medium text-text-muted transition-colors duration-150 hover:text-accent">About</a>
              <a href="#work" className="font-medium text-text-muted transition-colors duration-150 hover:text-accent">Work</a>
              <a href="contact.html" className="font-medium text-text-muted transition-colors duration-150 hover:text-accent">Contact</a>
            </nav>
            <button
              type="button"
              aria-label="Change language"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-muted transition-colors duration-150 hover:border-accent hover:text-accent"
            >
              <Globe size={18} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="work" className="mx-auto max-w-[1100px] px-8 py-16">
          <div className="mb-16 flex flex-col items-center gap-2 text-center">
            <div className="flex items-center gap-4">
              <span className="h-px w-[60px] bg-border" />
              <span className="h-2 w-2 rotate-45 bg-accent" aria-hidden="true" />
              <span className="h-px w-[60px] bg-border" />
            </div>
            <h2 className="text-[clamp(1.5rem,4vw,2.25rem)] font-extrabold uppercase tracking-[0.08em]">My Projects</h2>
          </div>

          <ul className="project-grid gap-8">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-[0.9rem] text-text-muted">
        <div className="mx-auto max-w-[1100px] px-8">
          <p>© 2026 Your Name. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
