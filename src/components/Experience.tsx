import {
  Building2,
  CheckCircle2,
  MapPin,
} from "lucide-react";

const responsibilities = [
  "Supported the migration of Odoo ERP from version 17 to version 18 across multiple business modules.",
  "Developed and customized ERP reports using QWeb, XML, and Odoo reporting frameworks.",
  "Gathered and analyzed business requirements with stakeholders and translated operational needs into system enhancements.",
  "Supported system testing, troubleshooting, and end users during ERP changes.",
  "Worked with cross-functional teams to improve workflows and business processes.",
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 bg-white py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Experience
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Practical experience with business systems.
          </h2>

          <p className="mt-4 leading-7 text-slate-500">
            Hands-on experience supporting ERP systems,
            business requirements, testing, and process
            improvement.
          </p>
        </div>

        <article className="mt-14 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/50">
          <div className="grid lg:grid-cols-[0.35fr_0.65fr]">
            <div className="border-b border-slate-200 bg-slate-900 p-8 text-white lg:border-b-0 lg:border-r lg:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600">
                <Building2 size={23} />
              </div>

              <p className="mt-7 text-sm font-semibold uppercase tracking-wider text-slate-400">
                Internship
              </p>

              <h3 className="mt-2 text-2xl font-bold">
                ERP Development Intern
              </h3>

              <p className="mt-4 leading-6 text-slate-300">
                Muhammad Hassan Sherbiny for Commerce
                (MHSC)
              </p>

              <div className="mt-6 flex items-center gap-2 text-sm text-slate-400">
                <MapPin size={16} />
                Al-Khobar, Saudi Arabia
              </div>

              <p className="mt-3 text-sm font-medium text-blue-300">
                Jun 2025 — Aug 2025
              </p>
            </div>

            <div className="p-7 sm:p-10">
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Key Contributions
              </p>

              <div className="mt-6 space-y-5">
                {responsibilities.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={19}
                      className="mt-1 shrink-0 text-blue-600"
                    />

                    <p className="leading-7 text-slate-600">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  "Odoo ERP",
                  "Requirements Analysis",
                  "QWeb",
                  "XML",
                  "System Testing",
                  "Process Improvement",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}