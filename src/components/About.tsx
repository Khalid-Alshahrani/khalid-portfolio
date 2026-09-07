import {
  BriefcaseBusiness,
  GraduationCap,
  Lightbulb,
  Workflow,
} from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "Software Engineering",
    description:
      "B.Sc. graduate from King Fahd University of Petroleum & Minerals.",
  },
  {
    icon: Workflow,
    title: "Business Systems",
    description:
      "Hands-on experience with ERP workflows, requirements analysis, and system support.",
  },
  {
    icon: Lightbulb,
    title: "Technology Solutions",
    description:
      "Interested in translating operational needs into practical digital solutions.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Cross-Functional Work",
    description:
      "Experience collaborating with technical teams and business stakeholders.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-slate-50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              About Me
            </p>

            <h2 className="mt-4 max-w-xl text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Bridging business needs and technology.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
              I&apos;m a Software Engineering graduate
              from KFUPM with practical experience across
              ERP systems, business requirements, system
              testing, process improvement, and digital
              product development.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg">
              During my internship, I worked with Odoo ERP
              on system migration, reporting,
              customization, requirements gathering, and
              user support. My academic and personal
              projects have also given me experience
              working across product design, APIs, web
              technologies, and user experience.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg">
              I&apos;m particularly interested in roles
              where technology is used to understand
              problems, improve processes, and deliver
              useful solutions.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/60"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={21} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}