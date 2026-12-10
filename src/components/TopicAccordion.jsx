import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";

const ACCENT = {
  blue: "text-blue-400",
  purple: "text-purple-400",
  teal: "text-teal-400",
  amber: "text-amber-400",
  rose: "text-rose-400",
};

// Expandable topic list. Each topic keeps its resources grouped by type so
// existing experiments, modules, tools and materials stay one click away.
export default function TopicAccordion({ groups, emptyLabel = "Resources are being added." }) {
  const { hash } = useLocation();

  // Open and scroll to a topic when arriving from search or a deep link.
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el && el.tagName === "DETAILS") el.open = true;
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash]);

  return (
    <div className="space-y-8">
      {groups.map((group) => (
        <section key={group.id} id={group.id}>
          <div className="flex items-center gap-3 mb-3">
            <h2 className="text-lg font-bold">{group.title}</h2>
            <span className="text-[10px] tracking-widest text-slate-500">{group.topics.length} TOPICS</span>
          </div>

          <div className="space-y-2">
            {group.topics.map((topic) => {
              const total = (topic.resources || []).reduce((sum, g) => sum + g.links.length, 0);
              return (
                <details
                  key={topic.id}
                  id={topic.id}
                  className="group glass overflow-hidden scroll-mt-24"
                >
                  <summary className="flex items-center justify-between gap-4 p-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-medium">{topic.title}</span>
                        {total === 0 && (
                          <span className="text-[9px] tracking-widest text-slate-500 border border-white/10 rounded-full px-2 py-0.5">
                            PLANNED
                          </span>
                        )}
                      </span>
                      <span className="block text-xs text-slate-400 mt-0.5">{topic.description}</span>
                    </span>
                    <span className="flex items-center gap-3 shrink-0">
                      <span className={`hidden sm:block text-[10px] tracking-widest ${ACCENT[group.accent] || "text-blue-400"}`}>
                        {total} {total === 1 ? "RESOURCE" : "RESOURCES"}
                      </span>
                      <ChevronDown className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180" />
                    </span>
                  </summary>

                  <div className="px-4 pb-4 border-t border-white/10 pt-3">
                    {total === 0 ? (
                      <p className="text-xs text-slate-500">{emptyLabel}</p>
                    ) : (
                      <div className="grid sm:grid-cols-2 gap-4">
                        {topic.resources.map((res) => (
                          <div key={res.label}>
                            <p className="text-[10px] tracking-widest text-slate-500 mb-1.5">{res.label.toUpperCase()}</p>
                            <ul className="space-y-1">
                              {res.links.map((link, i) => (
                                <li key={`${link.to}-${i}`}>
                                  {link.to ? (
                                    <Link to={link.to} className="text-sm text-blue-400 hover:text-blue-300 hover:underline">
                                      {link.label}
                                    </Link>
                                  ) : (
                                    <span className="text-sm text-slate-400">{link.label}</span>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </details>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
