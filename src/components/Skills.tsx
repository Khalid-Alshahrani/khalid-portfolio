import {
  Boxes,
  Code2,
  Database,
  Palette,
  Settings2,
  Users,
} from "lucide-react";

const skillGroups = [
  {
    icon: Users,
    title: "Business & Product",
    skills: [
      "Requirements Analysis",
      "System Testing",
      "UI/UX Design",
      "Agile",
      "Project Coordination",
    ],
  },
  {
    icon: Settings2,
    title: "ERP & Systems",
    skills: [
      "Odoo ERP",
      "QWeb",
      "XML",
      "ERP Technical Support",
      "Process Improvement",
    ],
  },
  {
    icon: Code2,
    title: "Development",
    skills: [
      "Python",
      "JavaScript",
      "React",
      "HTML",
      "CSS",
    ],
  },
  {
    icon: Database,
    title: "Data",
    skills: [
      "SQL",
      "Power BI",
      "Data Analysis",
    ],
  },
  {
    icon: Boxes,
    title: "Tools",
    skills: [
      "Git",
      "VS Code",
      "PyCharm",
      "Figma",
    ],
  },
  {
    icon: Palette,
    title: "Design & Delivery",
    skills: [
      "Wireframing",
      "User Flows",
      "Interactive Prototypes",
      "Responsive Web Design",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 bg-white py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Skills
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            A mix of business and technical skills.
          </h2>

          <p className="mt-4 leading-7 text-slate-500">
            Experience across business systems, product
            work, software development, data, and digital
            solution delivery.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <article
                key={group.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition hover:border-blue-200 hover:bg-white hover:shadow-lg hover:shadow-slate-200/50"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <Icon size={19} />
                  </div>

                  <h3 className="font-bold text-slate-900">
                    {group.title}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}