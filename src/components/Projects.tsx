import {
  ArrowUpRight,
  CloudSun,
  Code2,
  ExternalLink,
  LayoutTemplate,
  MapPin,
  Smartphone,
} from "lucide-react";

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
            A selection of work across product design,
            software development, APIs, and digital
            solutions.
          </p>
        </div>

        <div className="mt-14 space-y-8">
          <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
              <div className="flex min-h-[360px] items-center justify-center bg-gradient-to-br from-blue-600 via-blue-500 to-sky-400 p-8 sm:p-12">
                <div className="w-full max-w-md">
                  <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-blue-100">
                          Current Weather
                        </p>

                        <p className="mt-1 text-2xl font-bold text-white">
                          WeatherHub
                        </p>
                      </div>

                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white">
                        <CloudSun size={26} />
                      </div>
                    </div>

                    <div className="mt-8 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-6xl font-bold tracking-tight text-white">
                          32°
                        </p>

                        <p className="mt-2 text-blue-100">
                          Live weather &amp; forecasts
                        </p>
                      </div>

                      <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-sm text-white">
                        <MapPin size={15} />
                        Current Location
                      </div>
                    </div>

                    <div className="mt-8 grid grid-cols-3 gap-2">
                      {[
                        "Search",
                        "Forecast",
                        "Details",
                      ].map((feature) => (
                        <div
                          key={feature}
                          className="rounded-xl bg-white/10 px-3 py-3 text-center text-xs font-medium text-blue-50"
                        >
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
                    Featured Project
                  </span>

                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                    Live
                  </span>
                </div>

                <h3 className="mt-5 text-3xl font-bold tracking-tight text-slate-950">
                  WeatherHub
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  A production weather application that
                  provides current conditions and five-day
                  forecasts with city autocomplete,
                  location-based weather, and interactive
                  forecast details.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <ProjectFeature
                    icon={<Code2 size={18} />}
                    text="OpenWeather API integration"
                  />

                  <ProjectFeature
                    icon={<MapPin size={18} />}
                    text="Geolocation support"
                  />

                  <ProjectFeature
                    icon={<LayoutTemplate size={18} />}
                    text="Responsive interface"
                  />

                  <ProjectFeature
                    icon={<ArrowUpRight size={18} />}
                    text="Automated deployment"
                  />
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {weatherHubTech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="https://weatherhub-one.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    <ExternalLink size={17} />
                    Live Demo
                  </a>

                  <a
                    href="https://github.com/Khalid-Alshahrani/weatherhub"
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

          <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <span className="w-fit rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                  Graduation Project
                </span>

                <h3 className="mt-5 text-3xl font-bold tracking-tight text-slate-950">
                  Handz
                </h3>

                <p className="mt-2 font-semibold text-blue-600">
                  Home Services Marketplace
                </p>

                <p className="mt-4 leading-7 text-slate-600">
                  A cross-platform marketplace designed to
                  connect customers with home service
                  providers. My primary contribution focused
                  on UX/UI design, user flows, wireframes,
                  and interactive prototypes.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <ProjectFeature
                    icon={<Smartphone size={18} />}
                    text="Customer & provider journeys"
                  />

                  <ProjectFeature
                    icon={<LayoutTemplate size={18} />}
                    text="Wireframes & prototypes"
                  />

                  <ProjectFeature
                    icon={<MapPin size={18} />}
                    text="Booking & location flows"
                  />

                  <ProjectFeature
                    icon={<Code2 size={18} />}
                    text="Cross-functional development"
                  />
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {handzTech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex min-h-[340px] items-center justify-center bg-gradient-to-br from-slate-900 to-slate-700 p-8 sm:p-12">
                <div className="w-full max-w-sm">
                  <div className="mx-auto w-[220px] rounded-[2.5rem] border-[7px] border-slate-950 bg-white p-3 shadow-2xl">
                    <div className="rounded-[1.8rem] bg-slate-50 p-4">
                      <div className="mx-auto h-1.5 w-14 rounded-full bg-slate-300" />

                      <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                        <Smartphone size={23} />
                      </div>

                      <p className="mt-5 text-lg font-bold text-slate-900">
                        Handz
                      </p>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Find and book trusted home services.
                      </p>

                      <div className="mt-5 space-y-2">
                        {[
                          "Service Booking",
                          "Provider Profiles",
                          "Appointments",
                        ].map((item) => (
                          <div
                            key={item}
                            className="rounded-xl border border-slate-200 bg-white p-3 text-xs font-medium text-slate-600"
                          >
                            {item}
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 rounded-xl bg-blue-600 py-3 text-center text-xs font-semibold text-white">
                        Explore Services
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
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
      <span className="text-blue-600">
        {icon}
      </span>

      {text}
    </div>
  );
}