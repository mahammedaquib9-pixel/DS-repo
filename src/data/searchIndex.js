import { experiments } from "./experiments";
import { modules } from "./modules";
import { tools } from "./tools";
import { materials } from "./materials";
import { dsTopics, ccTopics } from "./library";

// Static destinations shown in the command palette before a query is typed.
export function getPaletteItems() {
  return [
    { group: "Sections", type: "PAGE", label: "Home", sub: "Dashboard", path: "/", keywords: "home landing dashboard start" },
    { group: "Sections", type: "PAGE", label: "Subjects", sub: "Data Science · Cloud Computing", path: "/subjects", keywords: "subjects directory" },
    { group: "Sections", type: "PAGE", label: "Hackathon", sub: "Events and results", path: "/hackathon", keywords: "hackathon event team deadline" },
    { group: "Sections", type: "PAGE", label: "Projects", sub: "Academic and personal work", path: "/projects", keywords: "projects work repo demo" },
    { group: "Sections", type: "PAGE", label: "Skill Learn", sub: "Tracks and roadmaps", path: "/skill-learn", keywords: "skills learn roadmap progress" },
    { group: "Sections", type: "PAGE", label: "Careers", sub: "Internships and jobs", path: "/careers", keywords: "career internship job placement resume" },
    { group: "Subjects", type: "SUBJECT", label: "Data Science", sub: "Topics, experiments, modules", path: "/subjects/data-science", keywords: "ds data science subject topics" },
    { group: "Subjects", type: "SUBJECT", label: "Cloud Computing", sub: "Topics and course handout", path: "/subjects/cloud-computing", keywords: "cc cloud computing subject topics aws" },
    { group: "Data Science", type: "PAGE", label: "DS Overview", sub: "Lab overview and ID card", path: "/ds", keywords: "ds overview lab" },
    { group: "Data Science", type: "PAGE", label: "Experiments", sub: "Data Science Lab", path: "/experiments", keywords: "experiments ds" },
    { group: "Data Science", type: "PAGE", label: "Modules", sub: "Data Science Lab", path: "/modules", keywords: "modules ds" },
    { group: "Data Science", type: "PAGE", label: "Tools", sub: "Data Science Lab", path: "/tools", keywords: "tools toolkit ds" },
  ];
}

export function getAllSearchItems() {
  const items = [];
  dsTopics.forEach((t) =>
    items.push({
      type: "DS TOPIC",
      label: t.title,
      sub: `Data Science · ${t.group}`,
      path: `/subjects/data-science#${t.id}`,
      keywords: `${t.title} ${t.group} ${t.description || ""}`,
    }),
  );
  ccTopics.forEach((t) =>
    items.push({
      type: "CC TOPIC",
      label: t.title,
      sub: `Cloud Computing · ${t.group}`,
      path: `/subjects/cloud-computing#${t.id}`,
      keywords: `${t.title} ${t.group} ${t.description || ""}`,
    }),
  );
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
