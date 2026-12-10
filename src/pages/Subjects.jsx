import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Breadcrumbs from "../components/Breadcrumbs";
import { ccCourse, ccTotalPeriods } from "../data/cc";
import { modules } from "../data/modules";
import { tools } from "../data/tools";
import { experiments } from "../data/experiments";

const subjects = [
  {
    code: "CC",
    name: "Cloud Computing",
    path: "/cc",
    description: "Course handout, modules and periods.",
    meta: `${ccCourse.modules.length} modules · ${ccTotalPeriods} periods`,
  },
  {
    code: "DS",
    name: "Data Science Lab",
    path: "/ds",
    description: "Experiments, modules and tools.",
    meta: `${experiments.length} experiments · ${modules.length} modules · ${tools.length} tools`,
  },
];

export default function Subjects() {
  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Subjects" }]} />

      <header>
        <p className="text-xs tracking-widest text-blue-400">COURSEWORK</p>
        <h1 className="text-3xl font-bold mt-1">Subjects</h1>
        <p className="text-slate-400 mt-2">Coursework organised by subject. Choose one to read.</p>
      </header>

      <div className="grid sm:grid-cols-2 gap-4">
        {subjects.map((subject) => (
          <motion.div key={subject.path} whileHover={{ y: -4 }}>
            <Link to={subject.path} className="glass p-6 flex flex-col gap-2 h-full hover:bg-white/10 transition">
              <p className="text-[10px] tracking-widest text-blue-400">{subject.code}</p>
              <h2 className="font-semibold text-xl">{subject.name}</h2>
              <p className="text-sm text-slate-400">{subject.description}</p>
              <p className="text-xs text-slate-500">{subject.meta}</p>
              <span className="mt-auto pt-3 text-sm text-blue-400">Open subject →</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
