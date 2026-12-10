import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon } from "lucide-react";
import SearchBar from "./SearchBar";
import { site } from "../data/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [focusSearch, setFocusSearch] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [dark, setDark] = useState(document.documentElement.classList.contains("dark"));
  const location = useLocation();

  useEffect(() => { setOpen(false); setFocusSearch(false); setPaletteOpen(false); }, [location.pathname]);

  useEffect(() => {
    const onShortcut = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && window.innerWidth < 1024) {
        e.preventDefault();
        setOpen(true);
        setFocusSearch(true);
      }
    };
    document.addEventListener("keydown", onShortcut);
    return () => document.removeEventListener("keydown", onShortcut);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("mbu_theme", next ? "dark" : "light");
  };

  const closeMenu = () => { setOpen(false); setFocusSearch(false); setPaletteOpen(false); };

  return (
    <header className="sticky top-0 z-40 glass-strong border-b border-white/10">
      {open && (
        <div aria-hidden="true" onClick={closeMenu} className="fixed inset-0 -z-10 bg-slate-950/60 backdrop-blur-sm lg:hidden" />
      )}

      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 grid place-items-center font-extrabold text-xs text-white">
            {site.mark}
          </span>
          <span className="leading-tight font-bold tracking-wide">
            <span className="block text-sm">{site.name}</span>
            <span className="block text-[10px] text-slate-400 tracking-widest">{site.tagline}</span>
          </span>
        </Link>

        <div className="flex-1 hidden lg:block max-w-md ml-auto min-w-0">
          <SearchBar placeholder="Search pages, experiments, modules..." />
        </div>

        <button onClick={toggleTheme} aria-label="Toggle theme" className="p-2 rounded-lg hover:bg-white/10 transition">
          {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 grid place-items-center font-bold text-sm" title="Aquib">A</div>
        <button className="lg:hidden p-2" aria-label="Menu" onClick={() => { setOpen(!open); setFocusSearch(false); setPaletteOpen(false); }}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <nav className={`lg:hidden px-4 pb-4 ${paletteOpen ? "overflow-visible" : "max-h-[calc(100vh-4.5rem)] overflow-y-auto"}`}>
          <div className="flex flex-col gap-3 text-sm tracking-widest text-slate-300">
            <Link to="/" onClick={closeMenu} className="hover:text-white">HOME</Link>
            <Link to="/cc" onClick={closeMenu} className="hover:text-white">CC</Link>

            <div>
              <p className="text-[10px] tracking-widest text-slate-500">SUBJECTS</p>
              <div className="mt-2 border-l border-white/10 pl-3 space-y-2">
                <Link to="/subjects" onClick={closeMenu} className="block hover:text-white">All subjects</Link>
                <Link to="/cc" onClick={closeMenu} className="block hover:text-white">CC — Cloud Computing</Link>
                <Link to="/ds" onClick={closeMenu} className="block hover:text-white">DS — Overview</Link>
                <Link to="/experiments" onClick={closeMenu} className="block text-[13px] normal-case tracking-normal text-slate-400 hover:text-white">DS — Experiments</Link>
                <Link to="/modules" onClick={closeMenu} className="block text-[13px] normal-case tracking-normal text-slate-400 hover:text-white">DS — Modules</Link>
                <Link to="/tools" onClick={closeMenu} className="block text-[13px] normal-case tracking-normal text-slate-400 hover:text-white">DS — Tools</Link>
              </div>
            </div>

            <Link to="/hackathon" onClick={closeMenu} className="hover:text-white">HACKATHON</Link>
            <Link to="/projects" onClick={closeMenu} className="hover:text-white">PROJECTS</Link>
            <Link to="/skills" onClick={closeMenu} className="hover:text-white">SKILLS</Link>
            <Link to="/career" onClick={closeMenu} className="hover:text-white">CAREER</Link>
            <SearchBar autoFocus={focusSearch} onOpenChange={setPaletteOpen} />
          </div>
        </nav>
      )}
    </header>
  );
}
