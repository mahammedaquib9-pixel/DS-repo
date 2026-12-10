import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition ${
    isActive ? "bg-blue-500/10 text-blue-300" : "text-slate-400 hover:bg-white/5 hover:text-white"
  }`;

const subClass = ({ isActive }) =>
  `flex items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-[13px] transition ${
    isActive ? "bg-blue-500/10 text-blue-300" : "text-slate-400 hover:bg-white/5 hover:text-white"
  }`;

export default function Sidebar() {
  return (
    <aside className="hidden lg:block w-56 shrink-0">
      <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto space-y-3">
        <nav className="glass p-3 space-y-1" aria-label="Main">
          <p className="px-3 pb-1 text-[10px] tracking-widest text-slate-500">PAGES</p>
          <NavLink to="/" end className={linkClass}>Home</NavLink>
        </nav>

        <nav className="glass p-3 space-y-1" aria-label="Subjects">
          <p className="px-3 pb-1 text-[10px] tracking-widest text-slate-500">SUBJECTS</p>
          <NavLink to="/subjects" end className={subClass}>All subjects</NavLink>

          <div className="pt-1">
            <p className="px-3 pt-2 pb-1 text-[10px] tracking-widest text-blue-400">CLOUD COMPUTING</p>
            <NavLink to="/cc" end className={subClass}>CC — Cloud Computing</NavLink>
          </div>

          <div>
            <p className="px-3 pt-2 pb-1 text-[10px] tracking-widest text-purple-400">DATA SCIENCE</p>
            <NavLink to="/ds" end className={subClass}>DS — Overview</NavLink>
            <NavLink to="/experiments" className={subClass}>Experiments</NavLink>
            <NavLink to="/modules" className={subClass}>Modules</NavLink>
            <NavLink to="/tools" className={subClass}>Tools</NavLink>
          </div>
        </nav>

        <nav className="glass p-3 space-y-1" aria-label="More">
          <p className="px-3 pb-1 text-[10px] tracking-widest text-slate-500">MORE</p>
          <NavLink to="/hackathon" className={linkClass}>Hackathon</NavLink>
          <NavLink to="/projects" className={linkClass}>Projects</NavLink>
          <NavLink to="/skills" className={linkClass}>Skills</NavLink>
          <NavLink to="/career" className={linkClass}>Career</NavLink>
        </nav>
      </div>
    </aside>
  );
}
