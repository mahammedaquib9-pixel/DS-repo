import { Link } from "react-router-dom";
import Breadcrumbs from "../components/Breadcrumbs";
import SubjectSwitcher from "../components/SubjectSwitcher";
import TopicAccordion from "../components/TopicAccordion";
import { dsTopicGroups, getDsTopicResources, dsStats } from "../data/library";
import { modules } from "../data/modules";

const groups = dsTopicGroups.map((group) => ({
  ...group,
  topics: group.topics.map((topic) => ({ ...topic, resources: getDsTopicResources(topic) })),
}));

export default function DataScience() {
  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Subjects", to: "/subjects" }, { label: "Data Science" }]} />
      <SubjectSwitcher active="ds" />

      <header>
        <p className="text-xs tracking-widest text-purple-400">SUBJECT · DATA SCIENCE</p>
        <h1 className="text-3xl font-bold mt-1">Data Science</h1>
        <p className="text-slate-400 mt-2 max-w-2xl">
          Every Data Science resource, organised by topic. Open a topic to reach its experiments,
          modules, tools and study material.
        </p>
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-sm">
        {[
          ["Topics", dsStats.topics],
          ["Experiments", dsStats.experiments],
          ["Modules", dsStats.modules],
          ["Tools", dsStats.tools],
        ].map(([label, value]) => (
          <div key={label} className="glass p-4">
            <p className="text-[10px] tracking-widest text-slate-500">{label.toUpperCase()}</p>
            <p className="font-semibold mt-1">{value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 text-sm">
        <Link to="/experiments" className="btn-ghost px-4 py-2 text-sm">All experiments</Link>
        <Link to="/modules" className="btn-ghost px-4 py-2 text-sm">All modules</Link>
        <Link to="/tools" className="btn-ghost px-4 py-2 text-sm">All tools</Link>
        <Link to="/ds" className="btn-ghost px-4 py-2 text-sm">Lab overview</Link>
      </div>

      <div className="flex items-center gap-3">
        <h2 className="text-xl font-bold">Topics</h2>
        <span className="text-[10px] tracking-widest text-slate-500">DIRECTLY INSIDE THE SUBJECT</span>
      </div>

      <TopicAccordion groups={groups} emptyLabel="No linked resources yet — this topic will grow as material is added." />

      <section className="glass p-5">
        <div className="flex items-baseline justify-between gap-3 mb-3">
          <h2 className="text-lg font-bold">Course modules</h2>
          <Link to="/modules" className="text-xs text-blue-400 hover:text-blue-300">Open modules →</Link>
        </div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {modules.map((m) => (
            <Link key={m.id} to={`/modules/${m.id}`} className="rounded-xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition">
              <p className="text-[10px] tracking-widest text-purple-400">MODULE {m.number}</p>
              <p className="font-medium mt-1">{m.title}</p>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">{m.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
