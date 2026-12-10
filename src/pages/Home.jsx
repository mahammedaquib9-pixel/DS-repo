import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Home as HomeIcon,
  BookOpen,
  Trophy,
  FolderKanban,
  GraduationCap,
  Briefcase,
  ArrowRight,
  Clock,
  Plus,
  Sparkles,
} from "lucide-react";
import SearchBar from "../components/SearchBar";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { site } from "../data/site";
import { modules } from "../data/modules";
import { getLibraryStats, getRecentResources, dsStats, ccStats } from "../data/library";
import { COLLECTION_KEYS } from "../data/collections";

const sections = [
  { name: "Home", path: "/", icon: HomeIcon, description: "Dashboard and quick access.", code: "HOME", accent: "text-blue-400" },
  { name: "Subjects", path: "/subjects", icon: BookOpen, description: "Data Science and Cloud Computing.", code: "SUBJECTS", accent: "text-purple-400" },
  { name: "Hackathon", path: "/hackathon", icon: Trophy, description: "Events, teams and results.", code: "HACKATHON", accent: "text-amber-400" },
  { name: "Projects", path: "/projects", icon: FolderKanban, description: "Academic and personal work.", code: "PROJECTS", accent: "text-teal-400" },
  { name: "Skill Learn", path: "/skill-learn", icon: GraduationCap, description: "Tracks, roadmaps and progress.", code: "SKILL LEARN", accent: "text-rose-400" },
  { name: "Careers", path: "/careers", icon: Briefcase, description: "Internships, jobs and preparation.", code: "CAREERS", accent: "text-blue-400" },
];

const stats = getLibraryStats();
const recent = getRecentResources(6);

function StatusPill({ children }) {
  return (
    <span className="text-[9px] tracking-widest text-blue-300 border border-blue-500/20 bg-blue-500/10 rounded-full px-2 py-0.5">
      {children}
    </span>
  );
}

export default function Home() {
  const [recentViews] = useLocalStorage("sr_recent", []);
  const [projects] = useLocalStorage(COLLECTION_KEYS.projects, []);
  const [hackathons] = useLocalStorage(COLLECTION_KEYS.hackathons, []);

  const viewed = recentViews.filter((item) => item.path !== "/").slice(0, 5);
  const featured = projects.slice(0, 3);
  const upcoming = hackathons.filter((h) => h.status === "Upcoming" || h.status === "Ongoing").slice(0, 3);

  const statCards = [
    ["Subjects", stats.subjects, "Data Science · Cloud Computing"],
    ["Topics", stats.topics, `${dsStats.topics} DS · ${ccStats.topics} CC`],
    ["Experiments", stats.experiments, "Hands-on lab work"],
    ["Modules", stats.modules, `${dsStats.modules} DS · ${ccStats.modules} CC`],
    ["Tools", stats.tools, "Documented in the library"],
    ["Materials", stats.materials, "Study documents"],
  ];

  return (
    <div className="space-y-10 py-2">
      {/* Hero */}
      <section className="text-center">
        <p className="inline-flex items-center gap-2 text-[10px] tracking-[0.25em] text-slate-400 border border-white/10 rounded-full px-3 py-1">
          <Sparkles className="w-3 h-3 text-blue-400" /> DIGITAL LIBRARY · {site.year}
        </p>
        <h1 className="text-3xl md:text-5xl font-extrabold mt-5">
          <span className="gradient-text">{site.student}</span>
        </h1>
        <p className="text-slate-400 max-w-xl mx-auto mt-3 text-sm">
          One organised place for coursework, cloud computing resources, hackathons, projects,
          skill tracks and career preparation.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          <Link to="/subjects" className="btn-primary inline-flex items-center gap-2">
            Browse subjects <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/projects" className="btn-ghost inline-flex items-center gap-2">
            View projects
          </Link>
        </div>
      </section>

      <SearchBar placeholder="Search subjects, topics, experiments, tools..." />

      {/* Stats */}
      <section className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
        {statCards.map(([label, value, sub]) => (
          <div key={label} className="glass p-4">
            <p className="text-[10px] tracking-widest text-slate-500">{label.toUpperCase()}</p>
            <p className="text-2xl font-bold mt-1">{value}</p>
            <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">{sub}</p>
          </div>
        ))}
      </section>

      {/* Quick access */}
      <section>
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-xl font-bold">Quick access</h2>
          <span className="text-[10px] tracking-widest text-slate-500">SIX SECTIONS</span>
        </div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <motion.div key={section.path} whileHover={{ y: -4 }}>
                <Link to={section.path} className="glass p-5 flex flex-col gap-3 h-full hover:bg-white/10 transition">
                  <div className="flex items-center justify-between">
                    <span className={`w-10 h-10 rounded-xl bg-white/5 grid place-items-center ${section.accent}`}>
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-[10px] tracking-widest text-slate-500">{section.code}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{section.name}</h3>
                    <p className="text-sm text-slate-400 mt-1">{section.description}</p>
                  </div>
                  <span className="mt-auto text-sm text-blue-400">Open →</span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Recent + viewed */}
      <section className="grid lg:grid-cols-2 gap-6">
        <div>
          <div className="flex items-baseline justify-between mb-3">
            <h2 className="text-xl font-bold">Recently added</h2>
            <span className="text-[10px] tracking-widest text-slate-500">LIBRARY</span>
          </div>
          <ul className="glass divide-y divide-white/5">
            {recent.map((item) => (
              <li key={`${item.path}-${item.label}`}>
                <Link to={item.path} className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-white/5 transition">
                  <span className="min-w-0">
                    <span className="block text-sm font-medium truncate">{item.label}</span>
                    <span className="block text-[11px] text-slate-500 truncate">{item.sub}</span>
                  </span>
                  <span className="shrink-0"><StatusPill>{item.kind.toUpperCase()}</StatusPill></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex items-baseline justify-between mb-3">
            <h2 className="text-xl font-bold">Recently viewed</h2>
            <Clock className="w-4 h-4 text-slate-500" />
          </div>
          <div className="glass p-4">
            {viewed.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm text-slate-400">Nothing viewed yet.</p>
                <p className="text-xs text-slate-500 mt-1">Pages you open will appear here.</p>
                <Link to="/subjects" className="inline-block mt-4 text-sm text-blue-400 hover:underline">
                  Start with the subjects →
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-white/5">
                {viewed.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="flex items-center justify-between gap-3 py-2.5 hover:text-white transition">
                      <span className="text-sm min-w-0 truncate">{item.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Progress + featured */}
      <section className="grid lg:grid-cols-2 gap-6">
        <div>
          <div className="flex items-baseline justify-between mb-3">
            <h2 className="text-xl font-bold">Learning progress</h2>
            <Link to="/modules" className="text-xs text-blue-400 hover:text-blue-300">DS modules →</Link>
          </div>
          <div className="glass p-5 space-y-3">
            {modules.map((m) => (
              <div key={m.id}>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span className="truncate pr-3">{m.title}</span>
                  <span className="shrink-0">{m.progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-teal-400" style={{ width: `${m.progress}%` }} />
                </div>
              </div>
            ))}
            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>Cloud Computing handout</span>
              <Link to="/subjects/cloud-computing" className="text-blue-400 hover:underline">
                {ccStats.modules} modules · {ccStats.periods} periods →
              </Link>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between mb-3">
            <h2 className="text-xl font-bold">Featured projects</h2>
            <Link to="/projects" className="text-xs text-blue-400 hover:text-blue-300">All projects →</Link>
          </div>
          {featured.length === 0 ? (
            <div className="glass p-6 text-center">
              <p className="text-sm text-slate-400">No projects added yet.</p>
              <p className="text-xs text-slate-500 mt-1">Add your academic and personal projects to feature them here.</p>
              <Link to="/projects" className="btn-ghost inline-flex items-center gap-2 mt-4 text-sm">
                <Plus className="w-4 h-4" /> Add a project
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {featured.map((p) => (
                <Link key={p.id} to="/projects" className="glass p-4 block hover:bg-white/10 transition">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-medium text-sm truncate">{p.title}</h3>
                    <StatusPill>{(p.status || "Project").toUpperCase()}</StatusPill>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">{p.description}</p>
                  {p.tech && <p className="text-[10px] tracking-widest text-teal-400 mt-2">{p.tech.toUpperCase()}</p>}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Upcoming hackathons */}
      <section>
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="text-xl font-bold">Upcoming hackathons</h2>
          <Link to="/hackathon" className="text-xs text-blue-400 hover:text-blue-300">All events →</Link>
        </div>
        {upcoming.length === 0 ? (
          <div className="glass p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-slate-400">No upcoming hackathons tracked yet.</p>
              <p className="text-xs text-slate-500 mt-1">Add events, deadlines, teams and results in the Hackathon section.</p>
            </div>
            <Link to="/hackathon" className="btn-ghost inline-flex items-center gap-2 text-sm">
              <Plus className="w-4 h-4" /> Add hackathon
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {upcoming.map((h) => (
              <Link key={h.id} to="/hackathon" className="glass p-5 hover:bg-white/10 transition">
                <div className="flex items-center justify-between gap-2">
                  <StatusPill>{(h.status || "UPCOMING").toUpperCase()}</StatusPill>
                  {h.date && <span className="text-[10px] text-slate-500">{h.date}</span>}
                </div>
                <h3 className="font-semibold mt-2">{h.title}</h3>
                {h.problem && <p className="text-xs text-slate-400 mt-1 line-clamp-2">{h.problem}</p>}
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
