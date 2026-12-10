import { Link, useLocation } from "react-router-dom";
import { materials } from "../data/materials";
import { site } from "../data/site";

const DS_PREFIXES = ["/ds", "/modules", "/experiments", "/tools", "/materials"];

const pageLinks = [
  ["Home", "/"],
  ["Subjects", "/subjects"],
  ["CC", "/cc"],
  ["DS — Overview", "/ds"],
  ["DS — Experiments", "/experiments"],
  ["DS — Modules", "/modules"],
  ["DS — Tools", "/tools"],
  ["Hackathon", "/hackathon"],
  ["Projects", "/projects"],
  ["Skills", "/skills"],
  ["Career", "/career"],
];

export default function Footer() {
  const { pathname } = useLocation();
  const isDs = DS_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  return (
    <footer className="mt-16 border-t border-white/10 py-10 px-4">
      <div className={`max-w-7xl mx-auto grid gap-8 text-sm text-slate-400 ${isDs ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
        <div>
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 grid place-items-center font-extrabold text-[10px] text-white">
              {site.mark}
            </span>
            <h3 className="font-bold text-white">{site.name}</h3>
          </div>
          <p className="mt-2">{site.brandLine}</p>
        </div>

        <div>
          <p className="text-[10px] tracking-widest text-slate-500 mb-3">PAGES</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2">
            {pageLinks.map(([label, to]) => (
              <Link key={to} to={to} className="hover:text-white transition">{label}</Link>
            ))}
          </div>
        </div>

        {isDs && (
          <div>
            <p className="text-[10px] tracking-widest text-slate-500 mb-3">DS DOCUMENTS</p>
            <div className="space-y-2">
              {materials.map((m) => (
                <Link key={m.id} to={`/materials/${m.id}`} className="block hover:text-white transition">{m.title}</Link>
              ))}
            </div>
          </div>
        )}

        <div>
          <p className="text-[10px] tracking-widest text-slate-500 mb-3">ELSEWHERE</p>
          <div className="flex gap-4">
            <span>GitHub</span><span>LinkedIn</span>
          </div>
        </div>
      </div>
      <p className="text-center text-xs text-slate-600 mt-8">© {site.year} {site.title} · {site.student}</p>
    </footer>
  );
}
