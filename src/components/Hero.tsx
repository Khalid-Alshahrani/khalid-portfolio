import Image from "next/image";

import {
  ArrowDown,
  ArrowRight,
  MapPin,
} from "lucide-react";

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.23c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.29-5.27-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.71 5.39-5.29 5.68.42.36.79 1.07.79 2.16v3.21c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  );
}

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

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-28 sm:pt-32"
    >
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-sky-100/70 blur-3xl" />

      <div className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 px-5 pb-16 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-10 lg:pb-20">
        <div className="order-2 lg:order-1">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-2 text-sm font-semibold text-blue-700">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            Software Engineering Graduate
          </div>

          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Hello, I&apos;m
          </p>

          <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            Khalid Abdullah
            <span className="block text-slate-950">
              Al Shahrani
            </span>
          </h1>

          <h2 className="mt-6 max-w-2xl text-xl font-semibold leading-relaxed text-slate-700 sm:text-2xl">
            Business Systems, Technology Solutions
            &amp; Digital Products
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-500 sm:text-lg">
            Software Engineering graduate from KFUPM
            with hands-on experience in ERP systems,
            requirements analysis, system testing, and
            building practical technology solutions.
          </p>

          <div className="mt-5 flex items-center gap-2 text-sm font-medium text-slate-500">
            <MapPin
              size={17}
              className="text-blue-600"
            />
            Dammam, Saudi Arabia
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              View My Work
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <a
              href="https://github.com/Khalid-Alshahrani"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
            >
              <GitHubIcon />
            </a>

            <a
              href="https://www.linkedin.com/in/khalid-alshahrani-385490256"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
            >
              <LinkedInIcon />
            </a>

            <div className="ml-2 hidden h-px w-12 bg-slate-200 sm:block" />

            <span className="hidden text-sm text-slate-400 sm:block">
              Open to opportunities
            </span>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="relative w-full max-w-[430px]">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-blue-100 via-sky-50 to-slate-100" />

            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-300/50">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/khalid-profile.png"
                  alt="Khalid Abdullah Al Shahrani"
                  fill
                  priority
                  sizes="(max-width: 1024px) 430px, 40vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="absolute -bottom-5 -left-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xl sm:-left-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Education
              </p>

              <p className="mt-1 font-bold text-slate-800">
                KFUPM
              </p>

              <p className="text-sm text-slate-500">
                Software Engineering
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 lg:block">
        <a
          href="#about"
          aria-label="Scroll to about section"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition hover:border-blue-200 hover:text-blue-600"
        >
          <ArrowDown size={18} />
        </a>
      </div>
    </section>
  );
}