import { ChevronDown, ExternalLink, GraduationCap } from "lucide-react";
import Breadcrumbs from "../components/Breadcrumbs";
import { useLocalStorage } from "../hooks/useLocalStorage";

const tracks = [
  {
    id: "java-python",
    title: "Java & Python Programming",
    code: "LANG",
    accent: "text-blue-400",
    topics: ["Language basics and syntax", "OOP and functions", "Collections and data structures", "File handling", "Exception handling", "Mini programs"],
    resources: [
      ["Python documentation", "https://docs.python.org/3/"],
      ["Java tutorials", "https://dev.java/learn/"],
      ["W3Schools Python", "https://www.w3schools.com/python/"],
    ],
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    code: "DSA",
    accent: "text-purple-400",
    topics: ["Arrays and strings", "Linked lists and stacks", "Trees and graphs", "Sorting and searching", "Recursion and dynamic programming", "Time and space complexity"],
    resources: [
      ["NeetCode roadmap", "https://neetcode.io/roadmap"],
      ["GeeksforGeeks DSA", "https://www.geeksforgeeks.org/data-structures/"],
      ["LeetCode", "https://leetcode.com/"],
    ],
  },
  {
    id: "sql-dbms",
    title: "SQL & DBMS",
    code: "DATA",
    accent: "text-teal-400",
    topics: ["Relational model", "SELECT, JOIN and GROUP BY", "Normalisation", "Transactions and indexing", "NoSQL basics", "Query practice"],
    resources: [
      ["SQLBolt", "https://sqlbolt.com/"],
      ["GfG DBMS tutorial", "https://www.geeksforgeeks.org/dbms/"],
      ["SQL practice", "https://www.hackerrank.com/domains/sql"],
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    code: "WEB",
    accent: "text-amber-400",
    topics: ["HTML semantics", "CSS layout and responsive design", "JavaScript essentials", "DOM and events", "Fetch and APIs", "Accessibility"],
    resources: [
      ["MDN Web Docs", "https://developer.mozilla.org/"],
      ["freeCodeCamp", "https://www.freecodecamp.org/"],
      ["web.dev", "https://web.dev/"],
    ],
  },
  {
    id: "full-stack",
    title: "Full Stack Development",
    code: "STACK",
    accent: "text-rose-400",
    topics: ["Frontend framework basics", "Backend routing and APIs", "Authentication", "Databases and ORMs", "Deployment", "Testing"],
    resources: [
      ["Full Stack Open", "https://fullstackopen.com/"],
      ["Roadmap: Full Stack", "https://roadmap.sh/full-stack"],
      ["The Odin Project", "https://www.theodinproject.com/"],
    ],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    code: "AI/ML",
    accent: "text-blue-400",
    topics: ["Maths for ML", "Supervised learning", "Unsupervised learning", "Model evaluation", "Deep learning basics", "Projects"],
    resources: [
      ["scikit-learn docs", "https://scikit-learn.org/stable/"],
      ["fast.ai", "https://www.fast.ai/"],
      ["Kaggle Learn", "https://www.kaggle.com/learn"],
    ],
  },
  {
    id: "aptitude",
    title: "Aptitude & Logical Reasoning",
    code: "APT",
    accent: "text-purple-400",
    topics: ["Quantitative aptitude", "Logical reasoning", "Verbal ability", "Data interpretation", "Speed and accuracy", "Mock tests"],
    resources: [
      ["IndiaBix aptitude", "https://www.indiabix.com/aptitude/questions-and-answers/"],
      ["GfG aptitude", "https://www.geeksforgeeks.org/aptitude/"],
    ],
  },
  {
    id: "interview-prep",
    title: "Interview Preparation",
    code: "PREP",
    accent: "text-teal-400",
    topics: ["Technical fundamentals", "DSA problem solving", "System design basics", "HR questions", "Behavioural stories", "Mock interviews"],
    resources: [
      ["GfG interview prep", "https://www.geeksforgeeks.org/interview-preparation/"],
      ["InterviewBit", "https://www.interviewbit.com/"],
      ["Pramp mock interviews", "https://www.pramp.com/"],
    ],
  },
  {
    id: "certifications",
    title: "Certifications & Courses",
    code: "CERT",
    accent: "text-amber-400",
    topics: ["Identify relevant certifications", "Complete one cloud course", "Complete one data course", "Add certificates to profile", "Update resume"],
    resources: [
      ["NPTEL", "https://nptel.ac.in/"],
      ["Coursera", "https://www.coursera.org/"],
      ["Microsoft Learn", "https://learn.microsoft.com/training/"],
    ],
  },
  {
    id: "roadmaps",
    title: "Learning Roadmaps",
    code: "PATH",
    accent: "text-rose-400",
    topics: ["Choose a target role", "Map required skills", "Build a study schedule", "Track weekly progress", "Build portfolio projects", "Review and iterate"],
    resources: [
      ["roadmap.sh", "https://roadmap.sh/"],
      ["Data Science roadmap", "https://roadmap.sh/data-science"],
      ["Cloud roadmap", "https://roadmap.sh/aws"],
    ],
  },
];

export default function SkillLearn() {
  const [progress, setProgress] = useLocalStorage("sr_skill_progress", {});

  const toggle = (trackId, index) => {
    const checked = progress[trackId] || [];
    const next = checked.includes(index)
      ? checked.filter((i) => i !== index)
      : [...checked, index];
    setProgress({ ...progress, [trackId]: next });
  };

  const totalTopics = tracks.reduce((sum, t) => sum + t.topics.length, 0);
  const doneTopics = tracks.reduce((sum, t) => sum + (progress[t.id]?.length || 0), 0);
  const overall = Math.round((doneTopics / totalTopics) * 100);

  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Skill Learn" }]} />

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="hidden sm:grid place-items-center w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 text-rose-300">
            <GraduationCap className="w-5 h-5" />
          </span>
          <div>
            <p className="text-xs tracking-widest text-blue-400">SKILL LEARN</p>
            <h1 className="text-3xl font-bold mt-1">Skill Learn</h1>
            <p className="text-slate-400 mt-2 max-w-2xl text-sm">
              Ten learning tracks with checklists and curated resources. Progress is saved in your browser.
            </p>
          </div>
        </div>
      </header>

      <section className="glass p-5">
        <div className="flex justify-between text-sm mb-2">
          <span className="font-medium">Overall progress</span>
          <span className="text-slate-400">{doneTopics} / {totalTopics} topics · {overall}%</span>
        </div>
        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-teal-400 transition-all" style={{ width: `${overall}%` }} />
        </div>
      </section>

      <div className="grid lg:grid-cols-2 gap-4">
        {tracks.map((track) => {
          const checked = progress[track.id] || [];
          const percent = Math.round((checked.length / track.topics.length) * 100);
          return (
            <details key={track.id} className="group glass overflow-hidden">
              <summary className="p-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className={`text-[10px] tracking-widest ${track.accent}`}>{track.code}</p>
                    <h2 className="font-semibold text-lg mt-0.5">{track.title}</h2>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-400">{percent}%</span>
                    <ChevronDown className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180" />
                  </div>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mt-3">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-teal-400 transition-all" style={{ width: `${percent}%` }} />
                </div>
              </summary>

              <div className="px-5 pb-5 pt-1 border-t border-white/10">
                <ul className="space-y-2 mt-3">
                  {track.topics.map((topic, index) => (
                    <li key={topic}>
                      <label className="flex items-start gap-2.5 text-sm cursor-pointer">
                        <input
                          type="checkbox"
                          checked={checked.includes(index)}
                          onChange={() => toggle(track.id, index)}
                          className="mt-0.5 w-4 h-4 rounded border-white/20 bg-white/5 accent-blue-500"
                        />
                        <span className={checked.includes(index) ? "text-slate-500 line-through" : "text-slate-300"}>
                          {topic}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-3 border-t border-white/10">
                  <p className="text-[10px] tracking-widest text-slate-500 mb-2">RESOURCES</p>
                  <div className="flex flex-wrap gap-2">
                    {track.resources.map(([label, url]) => (
                      <a
                        key={url}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 border border-white/10 rounded-full px-3 py-1 transition hover:bg-white/5"
                      >
                        {label} <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
