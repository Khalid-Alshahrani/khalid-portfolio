export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-7 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 text-center text-sm sm:px-8 md:flex-row md:text-left lg:px-10">
        <p>
          © {new Date().getFullYear()} Khalid Abdullah Al
          Shahrani
        </p>

        <p>
          Built with Next.js &amp; TypeScript
        </p>
      </div>
    </footer>
  );
}