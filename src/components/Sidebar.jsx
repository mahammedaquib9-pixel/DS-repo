import { Link, NavLink, useLocation } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition ${
    isActive ? "bg-blue-500/10 text-blue-300" : "text-slate-400 hover:bg-white/5 hover:text-white"
  }`;

const subClass = (active) =>
  `flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-[13px] transition ${
    active ? "bg-blue-500/10 text-blue-300" : "text-slate-400 hover:bg-white/5 hover:text-white"
  }`;

const DS_PREFIXES = ["/subjects/data-science", "/ds", "/experiments", "/modules", "/tools", "/materials"];
const CC_PREFIXES = ["/subjects/cloud-computing", "/cc"];

export default function Sidebar() {
  const { pathname } = useLocation();
  const dsActive = DS_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const ccActive = CC_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  return (
    <aside className="hidden lg:block w-56 shrink-0">
      <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto">
        <nav className="glass p-3 space-y-0.5" aria-label="Main navigation">
          <p className="px-3 pb-1 text-[10px] tracking-widest text-slate-500">NAVIGATION</p>

          <NavLink to="/" end className={linkClass}>Home</NavLink>

          <NavLink to="/subjects" end className={linkClass}>Subjects</NavLink>
          <div className="ml-3 border-l border-white/10 pl-2 pb-1 space-y-0.5">
            <Link to="/subjects/data-science" className={subClass(dsActive)}>Data Science</Link>
            <Link to="/subjects/cloud-computing" className={subClass(ccActive)}>Cloud Computing</Link>
          </div>

          <NavLink to="/hackathon" className={linkClass}>Hackathon</NavLink>
          <NavLink to="/projects" className={linkClass}>Projects</NavLink>
          <NavLink to="/skill-learn" className={linkClass}>Skill Learn</NavLink>
          <NavLink to="/careers" className={linkClass}>Careers</NavLink>
        </nav>
      </div>
    </aside>
  );
}
