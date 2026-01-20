import {
  ArrowRight,
  ExternalLink,
  Github,
  Mail,
  Download,
  Sparkles,
  Code2,
} from "lucide-react";
import { profile, projects, skills, timeline } from "./data/content";

export default function App() {
  return (
    <div className="min-h-screen text-white">
      <Background />
      <Navbar />

      {/* HERO */}
      <header className="mx-auto max-w-6xl px-5 pt-20 pb-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.05)]">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-black">
            <Sparkles size={16} />
          </span>
          {profile.role}
        </div>

        {/* HERO GRID */}
        <div className="mt-10 grid items-center gap-10 md:grid-cols-2">
          {/* LEFT */}
          <div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              {profile.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
              I’m{" "}
              <span className="text-white font-semibold">{profile.name}</span>.{" "}
              {profile.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-semibold text-black hover:opacity-90 transition"
              >
                View Projects <ArrowRight size={18} />
              </a>

              <a
                href={profile.github}
                target="_blank"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white hover:bg-white/10 transition backdrop-blur-xl"
              >
                <Github size={18} /> GitHub
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white hover:bg-white/10 transition backdrop-blur-xl"
              >
                <Mail size={18} /> Contact
              </a>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <StatCard title="Projects Built" value="10+" />
              <StatCard title="Primary Focus" value="UPSC" />
              <StatCard title="Stack" value="Web + AI/ML" />
            </div>
          </div>

          {/* RIGHT PHOTO */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <div className="absolute -inset-8 rounded-full bg-cyan-500/20 blur-3xl" />
              <div className="absolute -inset-10 rounded-full bg-fuchsia-500/10 blur-3xl" />

              <img
                src="/profile.jpeg"
                alt="Mukund Nikhil"
                className="relative h-44 w-44 rounded-full border border-white/15 object-cover shadow-2xl md:h-64 md:w-64"
              />
            </div>
          </div>
        </div>
      </header>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-6xl px-5 py-16">
        <SectionTitle
          title="About"
          subtitle="A short introduction about my work and focus."
        />

        <div className="mt-8 grid gap-5 md:grid-cols-5">
          <div className="md:col-span-3 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.05)]">
            <p className="text-white/70 leading-relaxed">
              I’m a 3rd year B.Tech CSE (AI) student and UPSC aspirant who builds
              projects in web development and AI/ML. I focus on creating proof
              of knowledge through structured repositories, premium UI, and
              practical implementations.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["Clean UI", "Fast Builds", "Practical Projects", "Consistency"].map(
                (x) => (
                  <span
                    key={x}
                    className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-sm text-white/70"
                  >
                    {x}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="md:col-span-2 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.05)]">
            <h3 className="text-lg font-semibold">Currently Learning</h3>
            <div className="mt-4 grid gap-3">
              <MiniRow icon={<Code2 size={18} />} text="Python Data Science" />
              <MiniRow icon={<Code2 size={18} />} text="Machine Learning" />
              <MiniRow icon={<Code2 size={18} />} text="AI Projects" />
            </div>

            <a
              href="#projects"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 font-semibold text-black hover:opacity-90 transition"
            >
              Explore Work <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="mx-auto max-w-6xl px-5 py-16">
        <SectionTitle title="Skills" subtitle="Core technologies I work with." />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {skills.map((s) => (
            <SkillCard key={s.title} title={s.title} items={s.items} />
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="mx-auto max-w-6xl px-5 py-16">
        <SectionTitle
          title="Projects"
          subtitle="Selected work that represents my learning and capability."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionTitle
          title="Journey"
          subtitle="Short timeline of learning and building."
        />
        <div className="mt-10 grid gap-4">
          {timeline.map((t) => (
            <div
              key={t.year}
              className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.05)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-sm text-white/70">
                  {t.year}
                </span>
                <h3 className="text-lg font-semibold">{t.title}</h3>
              </div>
              <p className="mt-3 text-white/70">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-6xl px-5 py-16">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.05)] md:p-12">
          <h2 className="text-2xl font-bold md:text-3xl">Let’s Connect</h2>
          <p className="mt-3 max-w-2xl text-white/70">
            Want to connect or collaborate? Feel free to reach out.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-semibold text-black hover:opacity-90 transition"
              href={`mailto:${profile.email}`}
            >
              <Mail size={18} /> {profile.email}
            </a>

            <a
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white hover:bg-white/10 transition backdrop-blur-xl"
              href={profile.github}
              target="_blank"
            >
              <Github size={18} /> GitHub
            </a>

            <a
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white hover:bg-white/10 transition backdrop-blur-xl"
              href={profile.resume}
              target="_blank"
            >
              <Download size={18} /> Resume
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10 text-center text-white/55">
        © {new Date().getFullYear()} {profile.name} • Built with React + Vite +
        Tailwind
      </footer>
    </div>
  );
}

/* ---------- Components ---------- */

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#060812]/55 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#" className="text-lg font-semibold tracking-wide text-white">
          Mukund<span className="text-white/50">.dev</span>
        </a>

        <div className="hidden gap-6 text-sm text-white/70 md:flex">
          <a className="hover:text-white" href="#about">
            About
          </a>
          <a className="hover:text-white" href="#skills">
            Skills
          </a>
          <a className="hover:text-white" href="#projects">
            Projects
          </a>
          <a className="hover:text-white" href="#contact">
            Contact
          </a>
        </div>

        <a
          href="#projects"
          className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black hover:opacity-90 transition"
        >
          View Work
        </a>
      </div>
    </nav>
  );
}

function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-[#060812]" />

      <div className="absolute -top-56 left-1/2 h-[780px] w-[780px] -translate-x-1/2 rounded-full bg-cyan-500/25 blur-[170px]" />
      <div className="absolute top-44 left-[-240px] h-[560px] w-[560px] rounded-full bg-indigo-500/25 blur-[170px]" />
      <div className="absolute bottom-[-280px] right-[-280px] h-[720px] w-[720px] rounded-full bg-fuchsia-500/20 blur-[190px]" />

      <div className="absolute inset-0 opacity-[0.10] [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:26px_26px]" />
    </div>
  );
}

function SectionTitle({ title, subtitle }) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-2xl font-bold text-white">{title}</h2>
      <p className="text-white/70">{subtitle}</p>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.05)]">
      <p className="text-sm text-white/60">{title}</p>
      <p className="mt-2 text-2xl font-bold text-white">{value}</p>
    </div>
  );
}

function SkillCard({ title, items }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.05)]">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((it) => (
          <span
            key={it}
            className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-sm text-white/70"
          >
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

function MiniRow({ icon, text }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
      <span className="text-white/70">{icon}</span>
      <span className="text-sm text-white/75">{text}</span>
    </div>
  );
}

function ProjectCard({ p }) {
  return (
    <div className="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.05)] transition hover:bg-white/10 hover:shadow-[0_0_40px_rgba(56,189,248,0.12)]">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/20">
        <div className="aspect-[16/9] w-full">
          <img
            src={p.image}
            alt={p.title}
            className="h-full w-full object-cover opacity-95 transition duration-300 group-hover:scale-[1.03]"
          />
        </div>
      </div>

      <h3 className="mt-5 text-lg font-semibold text-white">{p.title}</h3>
      <p className="mt-2 text-white/70">{p.desc}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <span
            key={s}
            className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-sm text-white/70"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {p.github && (
          <a
            href={p.github}
            target="_blank"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 transition"
          >
            <Github size={16} /> Code
          </a>
        )}

        {p.live && (
          <a
            href={p.live}
            target="_blank"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black hover:opacity-90 transition"
          >
            <ExternalLink size={16} /> Live
          </a>
        )}
      </div>
    </div>
  );
}
