import { Link } from "react-router-dom";

export default function SubjectSwitcher({ active }) {
  const cls = (key) =>
    `rounded-full border px-3 py-1 text-xs transition ${
      active === key
        ? "border-blue-400/40 bg-blue-500/10 text-blue-300"
        : "border-white/10 text-slate-400 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <nav aria-label="Subjects" className="flex flex-wrap items-center gap-2 mb-6">
      <span className="text-[10px] tracking-widest text-slate-500 mr-1">SUBJECTS</span>
      <Link to="/cc" className={cls("cc")}>CC — Cloud Computing</Link>
      <Link to="/ds" className={cls("ds")}>DS — Data Science Lab</Link>
      <Link to="/subjects" className="text-xs text-slate-500 hover:text-white transition">All subjects →</Link>
    </nav>
  );
}
