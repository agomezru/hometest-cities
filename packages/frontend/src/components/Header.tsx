import { Link } from "react-router-dom";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#10104c] text-white">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/20">
            🌍
          </span>
          <span className="font-semibold tracking-wide">cori clinical</span>
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          <button className="opacity-90 hover:opacity-100">ENG(UK) ▸</button>
          <button className="opacity-90 hover:opacity-100">$(USD) ▸</button>
          <button aria-label="Account" className="opacity-90 hover:opacity-100">
            👤
          </button>
        </nav>
      </div>
    </header>
  );
}
