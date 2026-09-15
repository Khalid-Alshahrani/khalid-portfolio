import {
  ArrowRight,
  Bot,
  CloudSun,
  Code2,
  ExternalLink,
  FileText,
  LayoutTemplate,
  MapPin,
  Smartphone,
  Sparkles,
} from "lucide-react";

const aiPortfolioTech = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "OpenAI",
  "Zod",
  "unpdf",
];

const weatherHubTech = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "OpenWeather API",
  "Vercel",
];

const handzTech = [
  "Figma",
  "Flutter",
  "Firebase",
  "Google Maps API",
  "ChatGPT API",
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 bg-slate-50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Selected Work
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Projects built around real problems.
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-500">
            A selection of work across AI, product
            development, APIs, business systems, and user
            experience.
          </p>
        </div>

        <div className="mt-14">
          {/* CV Portfolio Generator */}
          <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
              <div className="flex min-h-[420px] items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-7 sm:p-10 lg:p-12">
                <div className="w-full max-w-md">
                  <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl sm:p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
                          AI-Powered
                        </p>

                        <p className="mt-2 text-2xl font-bold text-white">
                          CV Portfolio Generator
                        </p>
                      </div>

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white">
                        <Sparkles size={24} />
                      </div>
                    </div>

                    <div className="mt-8 space-y-3">
                      <FlowStep
                        number="01"
                        icon={<FileText size={17} />}
                        title="Upload CV"
                        description="PDF resume"
                      />

                      <div className="ml-5 h-3 w-px bg-slate-700" />

                      <FlowStep
                        number="02"
                        icon={<Bot size={17} />}
                        title="AI Extraction"
                        description="Structured profile data"
                      />

                      <div className="ml-5 h-3 w-px bg-slate-700" />

                      <FlowStep
                        number="03"
                        icon={<LayoutTemplate size={17} />}
                        title="Review & Generate"
                        description="Portfolio preview"
                      />
                    </div>

                    <div className="mt-7 flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />

                      <p className="text-xs font-semibold text-emerald-300">
                        Live in production
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
                    Featured Project
                  </span>

                  <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
                    AI
                  </span>

                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                    Live
                  </span>
                </div>

                <h3 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  CV Portfolio Generator
                </h3>

                <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                  An AI-powered web application that turns
                  an uploaded CV into structured profile
                  data, lets the user review and edit the
                  extracted information, and generates a
                  professional portfolio preview.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <ProjectFeature
                    icon={<FileText size={18} />}
                    text="PDF CV extraction"
                  />

                  <ProjectFeature
                    icon={<Bot size={18} />}
                    text="AI structured data"
                  />

                  <ProjectFeature
                    icon={<Code2 size={18} />}
                    text="Schema validation"
                  />

                  <ProjectFeature
                    icon={<LayoutTemplate size={18} />}
                    text="Review & portfolio generation"
                  />
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {aiPortfolioTech.map((tech) => (
                    <TechBadge
                      key={tech}
                      tech={tech}
                    />
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="https://cv-portfolio-generator-phi.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    <ExternalLink size={17} />
                    Live Demo
                  </a>

                  <a
                    href="https://github.com/Khalid-Alshahrani/cv-portfolio-generator"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                  >
                    <Code2 size={17} />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </article>

          {/* Secondary Projects */}
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {/* WeatherHub */}
            <article className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="bg-gradient-to-br from-blue-600 to-sky-400 p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-100">
                      Weather Application
                    </p>

                    <h3 className="mt-1 text-2xl font-bold text-white">
                      WeatherHub
                    </h3>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white">
                    <CloudSun size={25} />
                  </div>
                </div>

                <div className="mt-8 flex items-end justify-between gap-4 rounded-2xl bg-white/10 p-5">
                  <div>
                    <p className="text-5xl font-bold tracking-tight text-white">
                      32°
                    </p>

                    <p className="mt-1 text-sm text-blue-100">
                      Current conditions
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-medium text-white">
                    <MapPin size={14} />
                    Location
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                    Live
                  </span>

                  <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                    Web App
                  </span>
                </div>

                <p className="mt-5 leading-7 text-slate-600">
                  A production weather application with
                  current conditions, five-day forecasts,
                  city autocomplete, geolocation, and
                  interactive forecast details.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {weatherHubTech.map((tech) => (
                    <TechBadge
                      key={tech}
                      tech={tech}
                    />
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <a
                    href="https://weatherhub-one.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700"
                  >
                    Live Demo
                    <ArrowRight size={16} />
                  </a>

                  <a
                    href="https://github.com/Khalid-Alshahrani/weatherhub"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-900"
                  >
                    GitHub
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </article>

            {/* Handz */}
            <article className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="flex min-h-[230px] items-center justify-center bg-gradient-to-br from-slate-900 to-slate-700 p-7 sm:p-8">
                <div className="flex w-full max-w-sm items-center gap-6 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white">
                    <Smartphone size={29} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Home Services Marketplace
                    </p>

                    <h3 className="mt-1 text-2xl font-bold text-white">
                      Handz
                    </h3>

                    <p className="mt-2 text-sm text-slate-300">
                      Book trusted home services.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <div>
                  <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                    Graduation Project
                  </span>
                </div>

                <p className="mt-5 leading-7 text-slate-600">
                  A cross-platform marketplace connecting
                  customers with home service providers. My
                  primary contribution focused on UX/UI,
                  user journeys, wireframes, and interactive
                  prototypes.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {handzTech.map((tech) => (
                    <TechBadge
                      key={tech}
                      tech={tech}
                    />
                  ))}
                </div>

                <div className="mt-auto pt-8">
                  <div className="grid grid-cols-2 gap-2 text-xs font-medium text-slate-500">
                    <div className="rounded-xl bg-slate-50 px-3 py-3">
                      User Flows
                    </div>

                    <div className="rounded-xl bg-slate-50 px-3 py-3">
                      Wireframes
                    </div>

                    <div className="rounded-xl bg-slate-50 px-3 py-3">
                      Prototypes
                    </div>

                    <div className="rounded-xl bg-slate-50 px-3 py-3">
                      UX/UI
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function FlowStep({
  number,
  icon,
  title,
  description,
}: {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-3.5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-blue-400">
            {number}
          </span>

          <p className="font-semibold text-white">
            {title}
          </p>
        </div>

        <p className="mt-0.5 text-xs text-slate-400">
          {description}
        </p>
      </div>
    </div>
  );
}

function ProjectFeature({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-medium text-slate-600">
      <span className="shrink-0 text-blue-600">
        {icon}
      </span>

      {text}
    </div>
  );
}

function TechBadge({
  tech,
}: {
  tech: string;
}) {
  return (
    <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
      {tech}
    </span>
  );
}