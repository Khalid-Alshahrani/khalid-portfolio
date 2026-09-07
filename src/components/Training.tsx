import {
  BarChart3,
  Bot,
  BriefcaseBusiness,
  ShieldCheck,
} from "lucide-react";

const training = [
  {
    icon: BarChart3,
    title: "Data Analysis Virtual Work Experience",
    organization: "stc × Misk",
    detail: "7 Hours • 2026",
  },
  {
    icon: ShieldCheck,
    title:
      "Cybersecurity Incident Response Virtual Work Experience",
    organization: "stc × Misk",
    detail: "2026",
  },
  {
    icon: BriefcaseBusiness,
    title: "Principles of Project Management",
    organization:
      "King Fahd University of Petroleum & Minerals",
    detail: "10 Hours • 2024",
  },
  {
    icon: Bot,
    title:
      "Task Automation with Report Generation using Python",
    organization:
      "King Fahd University of Petroleum & Minerals",
    detail: "10 Hours • 2025",
  },
];

export default function Training() {
  return (
    <section className="bg-slate-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Training &amp; Development
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Continuous learning across technology and
            business.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {training.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/50"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="font-bold leading-6 text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    {item.organization}
                  </p>

                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
                    {item.detail}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}