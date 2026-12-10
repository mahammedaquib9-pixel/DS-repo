import { experiments } from "./experiments";
import { modules } from "./modules";
import { tools } from "./tools";
import { materials } from "./materials";

// Static destinations shown in the command palette before a query is typed.
export function getPaletteItems() {
  return [
    { group: "Pages", type: "PAGE", label: "Home", sub: "Student record", path: "/", keywords: "home landing start" },
    { group: "Pages", type: "PAGE", label: "CC", sub: "Cloud Computing", path: "/cc", keywords: "cc cloud computing" },
    { group: "Pages", type: "PAGE", label: "Hackathon", sub: "Student record", path: "/hackathon", keywords: "hackathon event" },
    { group: "Pages", type: "PAGE", label: "Projects", sub: "Student record", path: "/projects", keywords: "projects work" },
    { group: "Pages", type: "PAGE", label: "Skills", sub: "Student record", path: "/skills", keywords: "skills tooling" },
    { group: "Pages", type: "PAGE", label: "Career", sub: "Student record", path: "/career", keywords: "career preparation" },
    { group: "Subjects", type: "SUBJECT", label: "All subjects", sub: "Subject directory", path: "/subjects", keywords: "subjects directory all" },
    { group: "Subjects", type: "SUBJECT", label: "CC — Cloud Computing", sub: "Subjects", path: "/cc", keywords: "cc cloud computing subject" },
    { group: "Subjects", type: "SUBJECT", label: "DS — Data Science Lab", sub: "Subjects", path: "/ds", keywords: "ds data science lab subject" },
    { group: "DS Lab", type: "DS LAB", label: "DS Overview", sub: "Data Science Lab", path: "/ds", keywords: "ds overview hub" },
    { group: "DS Lab", type: "DS LAB", label: "Experiments", sub: "Data Science Lab", path: "/experiments", keywords: "experiments ds" },
    { group: "DS Lab", type: "DS LAB", label: "Modules", sub: "Data Science Lab", path: "/modules", keywords: "modules ds" },
    { group: "DS Lab", type: "DS LAB", label: "Tools", sub: "Data Science Lab", path: "/tools", keywords: "tools toolkit ds" },
  ];
}

export function getAllSearchItems() {
  const items = [];
  experiments.forEach((e) => {
    items.push({ type: "EXPERIMENT", label: e.title, sub: `Experiment ${e.number}`, path: `/experiments/${e.id}/overview`, keywords: `${e.title} ${e.module} ${e.tools.join(" ")}` });
    e.subExperiments.forEach((s) => {
      items.push({ type: "SUB-EXPERIMENT", label: s.title, sub: `${e.title} · ${s.id}`, path: `/experiments/${e.id}/${s.id}`, keywords: `${s.title} ${e.title}` });
    });
  });
  modules.forEach((m) => items.push({ type: "MODULE", label: m.title, sub: `Module ${m.number}`, path: `/modules/${m.id}`, keywords: `${m.title} ${m.topics.join(" ")}` }));
  tools.forEach((t) => items.push({ type: "TOOL", label: t.name, sub: t.category, path: `/tools/${t.id}`, keywords: `${t.name} ${t.category} ${t.description}` }));
  materials.forEach((m) => items.push({ type: "MATERIAL", label: m.title, sub: "Study Material", path: `/materials/${m.id}`, keywords: m.title }));
  return items;
}

export function searchAll(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return [...getPaletteItems(), ...getAllSearchItems()].filter((item) => `${item.label} ${item.sub} ${item.keywords || ""}`.toLowerCase().includes(q));
}
