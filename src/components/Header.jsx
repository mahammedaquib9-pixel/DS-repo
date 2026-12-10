import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon, ChevronDown } from "lucide-react";
import SearchBar from "./SearchBar";
import { site } from "../data/site";

const links = [
  { to: "/", label: "HOME" },
  { to: "/cc", label: "CC" },
  { to: "/hackathon", label: "HACKATHON" },
  { to: "/projects", label: "PROJECTS" },
  { to: "/skills", label: "SKILLS" },
  { to: "/career", label: "CAREER" },
];

const DS_PREFIXES = ["/subjects", "/ds", "/modules", "/experiments", "/tools", "/materials"];

const linkClass = ({ isActive }) =>
  `text-[11px] tracking-widest transition ${isActive ? "text-blue-400" : "text-slate-400 hover:text-white"}`;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [focusSearch, setFocusSearch] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [subjectsOpen, setSubjectsOpen] = useState(false);
  const [dark, setDark] = useState(document.documentElement.classList.contains("dark"));
  const location = useLocation();
  const dropRef = useRef(null);

  const subjectsActive = DS_PREFIXES.some((p) => location.pathname === p || location.pathname.startsWith(`${p}/`));

  useEffect(() => { setOpen(false); setFocusSearch(false); setPaletteOpen(false); setSubjectsOpen(false); }, [location.pathname]);

  useEffect(() => {
    const onShortcut = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && window.innerWidth < 1280) {
        e.preventDefault();
        setOpen(true);
        setFocusSearch(true);
      }
    };
    document.addEventListener("keydown", onShortcut);
    return () => document.removeEventListener("keydown", onShortcut);
  }, []);

  useEffect(() => {
    if (!subjectsOpen) return;
    const onDown = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setSubjectsOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setSubjectsOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [subjectsOpen]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("mbu_theme", next ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-40 glass-strong border-b border-white/10">
      {open && (
        <div
          aria-hidden="true"
          onClick={() => { setOpen(false); setFocusSearch(false); setPaletteOpen(false); }}
          className="fixed inset-0 -z-10 bg-slate-950/60 backdrop-blur-sm xl:hidden"
        />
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

        <nav className="hidden xl:flex items-center gap-4 ml-2">
          {links.slice(0, 2).map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={linkClass}>{l.label}</NavLink>
          ))}

          <div ref={dropRef} className="relative">
            <button
              onClick={() => setSubjectsOpen((v) => !v)}
              aria-expanded={subjectsOpen}
              aria-haspopup="menu"
              className={`flex items-center gap-1 text-[11px] tracking-widest transition ${subjectsActive ? "text-blue-400" : "text-slate-400 hover:text-white"}`}
            >
              SUBJECTS
              <ChevronDown className={`w-3.5 h-3.5 transition ${subjectsOpen ? "rotate-180" : ""}`} />
            </button>

            {subjectsOpen && (
              <div className="absolute left-0 top-full mt-3 w-72 glass-strong shadow-2xl p-2 z-50">
                <Link to="/cc" onClick={() => setSubjectsOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-white/10 transition">
                  <span className="text-[10px] tracking-widest text-blue-400">CC</span>
                  <span className="text-sm">Cloud Computing</span>
                </Link>
                <Link to="/ds" onClick={() => setSubjectsOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-white/10 transition">
                  <span className="text-[10px] tracking-widest text-purple-400">DS</span>
                  <span className="text-sm">Data Science Lab</span>
                </Link>
                <div className="ml-9 mt-1 border-l border-white/10 pl-3 py-1 space-y-1">
                  {[["Experiments", "/experiments"], ["Modules", "/modules"], ["Tools", "/tools"]].map(([label, to]) => (
                    <Link key={to} to={to} onClick={() => setSubjectsOpen(false)} className="block rounded-md px-2 py-1.5 text-xs text-slate-400 hover:text-white hover:bg-white/10 transition">
                      {label}
                    </Link>
                  ))}
                </div>
                <div className="mt-1 border-t border-white/10 pt-1">
                  <Link to="/subjects" onClick={() => setSubjectsOpen(false)} className="block rounded-md px-3 py-2 text-[10px] tracking-widest text-slate-400 hover:text-white hover:bg-white/10 transition">
                    ALL SUBJECTS →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {links.slice(2).map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>{l.label}</NavLink>
          ))}
        </nav>

        <div className="flex-1 hidden xl:block max-w-md ml-auto min-w-0">
          <SearchBar placeholder="Search pages, experiments, modules..." />
        </div>

        <button onClick={toggleTheme} aria-label="Toggle theme" className="p-2 rounded-lg hover:bg-white/10 transition">
          {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 grid place-items-center font-bold text-sm" title="Aquib">A</div>
        <button className="xl:hidden p-2" aria-label="Menu" onClick={() => { setOpen(!open); setFocusSearch(false); setPaletteOpen(false); }}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <nav className={`xl:hidden px-4 pb-4 ${paletteOpen ? "overflow-visible" : "max-h-[calc(100vh-4.5rem)] overflow-y-auto"}`}>
          <div className="flex flex-col gap-3 text-sm tracking-widest text-slate-300">
            <Link to="/" onClick={() => setOpen(false)} className="hover:text-white">HOME</Link>
            <Link to="/cc" onClick={() => setOpen(false)} className="hover:text-white">CC</Link>

            <div>
              <p className="text-[10px] tracking-widest text-slate-500">SUBJECTS</p>
              <div className="mt-2 border-l border-white/10 pl-3 space-y-2">
                <Link to="/subjects" onClick={() => setOpen(false)} className="block hover:text-white">All subjects</Link>
                <Link to="/cc" onClick={() => setOpen(false)} className="block hover:text-white">CC — Cloud Computing</Link>
                <Link to="/ds" onClick={() => setOpen(false)} className="block hover:text-white">DS — Overview</Link>
                <Link to="/experiments" onClick={() => setOpen(false)} className="block text-[13px] normal-case tracking-normal text-slate-400 hover:text-white">DS — Experiments</Link>
                <Link to="/modules" onClick={() => setOpen(false)} className="block text-[13px] normal-case tracking-normal text-slate-400 hover:text-white">DS — Modules</Link>
                <Link to="/tools" onClick={() => setOpen(false)} className="block text-[13px] normal-case tracking-normal text-slate-400 hover:text-white">DS — Tools</Link>
              </div>
            </div>

            <Link to="/hackathon" onClick={() => setOpen(false)} className="hover:text-white">HACKATHON</Link>
            <Link to="/projects" onClick={() => setOpen(false)} className="hover:text-white">PROJECTS</Link>
            <Link to="/skills" onClick={() => setOpen(false)} className="hover:text-white">SKILLS</Link>
            <Link to="/career" onClick={() => setOpen(false)} className="hover:text-white">CAREER</Link>
            <SearchBar autoFocus={focusSearch} onOpenChange={setPaletteOpen} />
          </div>
        </nav>
      )}
    </header>
  );
}
