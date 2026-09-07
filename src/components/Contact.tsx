import {
  ArrowUpRight,
  Mail,
  MapPin,
} from "lucide-react";

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V8.98h3.42v1.57h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.29h-3.56ZM5.32 7.41a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13Zm1.78 13.04H3.54V8.98H7.1v11.47Z" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-slate-900 py-24 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400">
              Contact
            </p>

            <h2 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
              Let&apos;s connect.
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              I&apos;m open to opportunities where I can
              contribute across technology, business
              systems, digital products, and solution
              delivery.
            </p>

            <a
              href="mailto:kshahrani2002@gmail.com"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-500"
            >
              <Mail size={18} />
              Get in Touch
            </a>
          </div>

          <div className="space-y-3">
            <a
              href="mailto:kshahrani2002@gmail.com"
              className="group flex items-center justify-between rounded-2xl border border-slate-700 bg-slate-800/60 p-5 transition hover:border-blue-500 hover:bg-slate-800"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-700 text-blue-400">
                  <Mail size={20} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Email
                  </p>

                  <p className="mt-1 text-sm font-medium text-slate-200 sm:text-base">
                    kshahrani2002@gmail.com
                  </p>
                </div>
              </div>

              <ArrowUpRight
                size={18}
                className="text-slate-500 transition group-hover:text-blue-400"
              />
            </a>

            <a
              href="https://www.linkedin.com/in/khalid-alshahrani-385490256"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-slate-700 bg-slate-800/60 p-5 transition hover:border-blue-500 hover:bg-slate-800"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-700 text-blue-400">
                  <LinkedInIcon />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    LinkedIn
                  </p>

                  <p className="mt-1 font-medium text-slate-200">
                    Khalid Al Shahrani
                  </p>
                </div>
              </div>

              <ArrowUpRight
                size={18}
                className="text-slate-500 transition group-hover:text-blue-400"
              />
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-slate-700 bg-slate-800/60 p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-700 text-blue-400">
                <MapPin size={20} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Location
                </p>

                <p className="mt-1 font-medium text-slate-200">
                  Dammam, Saudi Arabia
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}