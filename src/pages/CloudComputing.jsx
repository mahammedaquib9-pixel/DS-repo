import Breadcrumbs from "../components/Breadcrumbs";
import SubjectSwitcher from "../components/SubjectSwitcher";
import { ccCourse, ccTotalPeriods } from "../data/cc";

export default function CloudComputing() {
  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Subjects", to: "/subjects" }, { label: "CC" }]} />
      <SubjectSwitcher active="cc" />

      <header>
        <p className="text-xs tracking-widest text-blue-400">SUBJECT · CC</p>
        <h1 className="text-3xl font-bold mt-1">Cloud Computing (CC)</h1>
        <p className="text-slate-400 mt-2">{ccCourse.shortLine}</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-sm">
        <div className="glass p-4">
          <p className="text-[10px] tracking-widest text-slate-500">MODULES</p>
          <p className="font-semibold mt-1">{ccCourse.modules.length}</p>
        </div>
        <div className="glass p-4">
          <p className="text-[10px] tracking-widest text-slate-500">TOTAL PERIODS</p>
          <p className="font-semibold mt-1">{ccTotalPeriods}</p>
        </div>
        <div className="glass p-4">
          <p className="text-[10px] tracking-widest text-slate-500">FACULTY</p>
          <p className="font-semibold mt-1">{ccCourse.faculty}</p>
        </div>
      </div>

      <section>
        <div className="flex items-baseline gap-3 mb-4">
          <h2 className="text-xl font-bold">CHO</h2>
          <span className="text-xs tracking-widest text-slate-500">COURSE HANDOUT</span>
        </div>

        <div className="space-y-4">
          {ccCourse.modules.map((m) => (
            <article key={m.number} className="glass p-5">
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
