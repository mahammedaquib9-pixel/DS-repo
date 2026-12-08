import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { site } from "../data/site";

const pages = [
  { code: "CC", name: "Cloud Computing", label: "CC", path: "/cc", description: "Course handout, modules and periods." },
  { code: "DS", name: "Data Science Lab", label: "DS", path: "/ds", description: "Experiments, modules and tools." },
  { code: "HACKATHON", name: "Hackathon", label: "Hackathon", path: "/hackathon", description: "Event work and submissions." },
  { code: "PROJECTS", name: "Projects", label: "Projects", path: "/projects", description: "Project work and write-ups." },
  { code: "SKILLS", name: "Skills", label: "Skills", path: "/skills", description: "Skills and tooling notes." },
  { code: "CAREER", name: "Career", label: "Career", path: "/career", description: "Career preparation notes." },
];

export default function Home() {
  return (
    <div className="space-y-10 py-6">
      <section className="text-center">
        <p className="inline-block text-[10px] tracking-[0.25em] text-slate-400 border border-white/10 rounded-full px-3 py-1">
          STUDENT RECORD · {site.year}
        </p>
        <h1 className="text-3xl md:text-5xl font-extrabold mt-5">{site.student}</h1>
        <p className="text-slate-400 max-w-xl mx-auto mt-3 text-sm">
          Coursework, experiments and notes, organised by subject.
        </p>
      </section>

      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {pages.map((page) => (
          <motion.div key={page.path} whileHover={{ y: -4 }}>
            <Link to={page.path} className="glass p-5 flex flex-col gap-2 h-full hover:bg-white/10 transition">
              <p className="text-[10px] tracking-widest text-blue-400">{page.code}</p>
              <h2 className="font-semibold text-lg">{page.name}</h2>
              <p className="text-sm text-slate-400">{page.description}</p>
              <span className="mt-auto pt-2 text-sm text-blue-400">Open →</span>
            </Link>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
