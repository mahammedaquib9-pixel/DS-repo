import { Link } from "react-router-dom";
import Breadcrumbs from "../components/Breadcrumbs";
import SubjectSwitcher from "../components/SubjectSwitcher";
import TopicAccordion from "../components/TopicAccordion";
import { ccCourse, ccTotalPeriods } from "../data/cc";
import { ccTopicGroups, getCcTopicResources, ccStats } from "../data/library";

const groups = ccTopicGroups.map((group) => ({
  ...group,
  topics: group.topics.map((topic) => ({ ...topic, resources: getCcTopicResources(topic) })),
}));

export default function CloudComputing() {
  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Subjects", to: "/subjects" }, { label: "Cloud Computing" }]} />
      <SubjectSwitcher active="cc" />

      <header>
        <p className="text-xs tracking-widest text-blue-400">SUBJECT · CLOUD COMPUTING</p>
        <h1 className="text-3xl font-bold mt-1">Cloud Computing</h1>
        <p className="text-slate-400 mt-2 max-w-2xl">
          Topics from the course handout, followed by the full CHO. Open a topic to jump to the
          module that covers it.
        </p>
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-sm">
        {[
          ["Modules", ccStats.modules],
          ["Periods", ccTotalPeriods],
          ["Topics", ccStats.topics],
          ["Faculty", ccCourse.faculty],
        ].map(([label, value]) => (
          <div key={label} className="glass p-4">
            <p className="text-[10px] tracking-widest text-slate-500">{label.toUpperCase()}</p>
            <p className="font-semibold mt-1">{value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <a href="#topics" className="btn-ghost px-4 py-2 text-sm">Topics</a>
        <a href="#cho" className="btn-ghost px-4 py-2 text-sm">Course handout</a>
        <Link to="/subjects" className="btn-ghost px-4 py-2 text-sm">All subjects</Link>
      </div>

      <div id="topics" className="scroll-mt-24 flex items-center gap-3">
        <h2 className="text-xl font-bold">Topics</h2>
        <span className="text-[10px] tracking-widest text-slate-500">DIRECTLY INSIDE THE SUBJECT</span>
      </div>

      <TopicAccordion groups={groups} emptyLabel="Not covered in the current handout — this topic is planned for future notes." />

      <section id="cho" className="scroll-mt-24">
        <div className="flex items-baseline gap-3 mb-4">
          <h2 className="text-xl font-bold">CHO</h2>
          <span className="text-xs tracking-widest text-slate-500">COURSE HANDOUT · {ccTotalPeriods} PERIODS</span>
        </div>

        <div className="space-y-4">
          {ccCourse.modules.map((m) => (
            <article key={m.number} id={`module-${m.number}`} className="glass p-5 scroll-mt-24">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] tracking-widest text-purple-400">MODULE {m.number}</p>
                  <h3 className="font-semibold text-lg mt-1">{m.title}</h3>
                </div>
                <span className="shrink-0 text-[10px] tracking-widest text-slate-400 border border-white/10 rounded-full px-2.5 py-1">
                  {m.periods} PERIODS
                </span>
              </div>

              <div className="mt-4 space-y-4">
                {m.sections.map((s) => (
                  <div key={s.heading}>
                    <p className="text-[10px] tracking-widest text-teal-400">{s.heading.toUpperCase()}</p>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1 text-sm text-slate-300">
                      {s.topics.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
