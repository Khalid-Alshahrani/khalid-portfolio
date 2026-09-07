import { Download } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#home"
          className="text-xl font-bold tracking-tight text-slate-900"
        >
          Khalid
          <span className="text-blue-600">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#about"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            About
          </a>

          <a
            href="#projects"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Projects
          </a>

          <a
            href="#experience"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Experience
          </a>

          <a
            href="#skills"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Skills
          </a>

          <a
            href="#contact"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Contact
          </a>
        </div>

        <a
          href="/Khalid-Alshahrani-CV.pdf"
          download
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
        >
          <Download size={16} />

          <span className="hidden sm:inline">
            Download CV
          </span>

          <span className="sm:hidden">
            CV
          </span>
        </a>
      </nav>
    </header>
  );
}