import { Briefcase, ExternalLink } from "lucide-react";
import CollectionPage from "../components/CollectionPage";
import {
  CAREER_TYPES,
  COLLECTION_KEYS,
  careerFields,
} from "../data/collections";

const prepResources = [
  {
    title: "Technical interview questions",
    description: "Core CS, DSA and subject-wise questions.",
    links: [
      ["GeeksforGeeks", "https://www.geeksforgeeks.org/interview-preparation/"],
      ["InterviewBit", "https://www.interviewbit.com/"],
    ],
  },
  {
    title: "HR interview questions",
    description: "Behavioural and situational answers.",
    links: [
      ["GfG HR questions", "https://www.geeksforgeeks.org/hr-interview-questions/"],
      ["Indeed guide", "https://www.indeed.com/career-advice/interviewing/hr-interview-questions"],
    ],
  },
  {
    title: "Resume building",
    description: "Templates and review checklists.",
    links: [
      ["Overleaf templates", "https://www.overleaf.com/latex/templates/tagged/cv"],
      ["Harvard resume guide", "https://careerservices.fas.harvard.edu/resources/resume/"],
    ],
  },
  {
    title: "Aptitude preparation",
    description: "Quantitative, logical and verbal practice.",
    links: [
      ["IndiaBix", "https://www.indiabix.com/"],
      ["GfG aptitude", "https://www.geeksforgeeks.org/aptitude/"],
    ],
  },
  {
    title: "Coding assessments",
    description: "Timed practice for online rounds.",
    links: [
      ["LeetCode", "https://leetcode.com/"],
      ["HackerRank", "https://www.hackerrank.com/"],
    ],
  },
  {
    title: "Career roadmaps",
    description: "Plan the skills for your target role.",
    links: [
      ["roadmap.sh", "https://roadmap.sh/"],
      ["Data Science roadmap", "https://roadmap.sh/data-science"],
    ],
  },
];

function PrepResources() {
  return (
    <section className="space-y-3">
      <div className="flex items-baseline gap-3">
        <h2 className="text-xl font-bold">Preparation resources</h2>
        <span className="text-[10px] tracking-widest text-slate-500">CURATED LINKS</span>
      </div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {prepResources.map((resource) => (
          <div key={resource.title} className="glass p-4">
            <h3 className="font-medium text-sm">{resource.title}</h3>
            <p className="text-xs text-slate-400 mt-1">{resource.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {resource.links.map(([label, url]) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-blue-400 hover:text-blue-300 border border-white/10 rounded-full px-2.5 py-1 transition hover:bg-white/5"
                >
                  {label} <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Careers() {
  return (
    <CollectionPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Careers" }]}
      eyebrow="CAREERS"
      title="Careers"
      description="Internships, jobs and placement drives in one tracker, plus curated preparation resources for interviews, resumes and aptitude."
      icon={Briefcase}
      storageKey={COLLECTION_KEYS.careers}
      fields={careerFields}
      statusField="status"
      filterField="type"
      filterOptions={CAREER_TYPES}
      emptyTitle="No opportunities tracked yet"
      emptyBody="Add an internship, job or placement drive to keep its deadline, application link and preparation notes together."
      addLabel="Add opportunity"
      searchFields={["title", "company", "notes", "location"]}
      before={<PrepResources />}
    />
  );
}
