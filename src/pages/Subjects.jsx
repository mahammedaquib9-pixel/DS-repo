import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Breadcrumbs from "../components/Breadcrumbs";
import { dsStats, ccStats } from "../data/library";

const subjects = [
  {
    code: "DS",
    name: "Data Science",
    path: "/subjects/data-science",
    description: "Experiments, modules, tools and study material organised by topic.",
    meta: `${dsStats.topics} topics · ${dsStats.experiments} experiments · ${dsStats.modules} modules`,
    accent: "text-purple-400",
    border: "hover:border-purple-400/30",
  },
  {
    code: "CC",
    name: "Cloud Computing",
    path: "/subjects/cloud-computing",
    description: "Course handout modules and a topic index from fundamentals to AWS.",
    meta: `${ccStats.topics} topics · ${ccStats.modules} modules · ${ccStats.periods} periods`,
    accent: "text-blue-400",
    border: "hover:border-blue-400/30",
  },
];

export default function Subjects() {
  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Subjects" }]} />

      <header>
        <p className="text-xs tracking-widest text-blue-400">SUBJECTS</p>
        <h1 className="text-3xl font-bold mt-1">Choose a subject</h1>
        <p className="text-slate-400 mt-2">Two subjects. Every topic and resource lives inside them.</p>
      </header>

      <div className="grid sm:grid-cols-2 gap-4">
        {subjects.map((subject) => (
          <motion.div key={subject.path} whileHover={{ y: -4 }}>
            <Link
              to={subject.path}
              className={`glass p-6 flex flex-col gap-2 h-full border transition hover:bg-white/10 ${subject.border}`}
            >
              <p className={`text-[10px] tracking-widest ${subject.accent}`}>{subject.code}</p>
              <h2 className="font-semibold text-2xl">{subject.name}</h2>
              <p className="text-sm text-slate-400">{subject.description}</p>
              <p className="text-xs text-slate-500 mt-1">{subject.meta}</p>
              <span className="mt-auto pt-4 text-sm text-blue-400">Open subject →</span>
            </Link>
          </motion.div>
        ))}
      </div>

      <section className="glass p-5 text-sm text-slate-400">
        Topics are shown directly inside each subject page. Each topic expands to the experiments,
        modules, tools and documents that belong to it.
      </section>
    </div>
  );
}
