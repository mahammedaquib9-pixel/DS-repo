import { FolderKanban } from "lucide-react";
import CollectionPage from "../components/CollectionPage";
import {
  COLLECTION_KEYS,
  PROJECT_CATEGORIES,
  projectFields,
} from "../data/collections";

export default function Projects() {
  return (
    <CollectionPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Projects" }]}
      eyebrow="WORK"
      title="Projects"
      description="Academic, personal, mini and major projects with technologies, repositories, live demos, documentation, screenshots and status."
      icon={FolderKanban}
      storageKey={COLLECTION_KEYS.projects}
      fields={projectFields}
      statusField="status"
      filterField="category"
      filterOptions={PROJECT_CATEGORIES}
      emptyTitle="No projects added yet"
      emptyBody="Add a project to keep its description, tech stack, repository, live demo, docs and screenshots together."
      addLabel="Add project"
      searchFields={["title", "description", "tech", "status"]}
      before={({ items, filter, setFilter }) => (
        <div className="flex flex-wrap gap-2">
          {["All", ...PROJECT_CATEGORIES].map((category) => {
            const count = category === "All"
              ? items.length
              : items.filter((item) => item.category === category).length;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${
                  filter === category
                    ? "border-blue-400/40 bg-blue-500/10 text-blue-300"
                    : "border-white/10 text-slate-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                {category} · {count}
              </button>
            );
          })}
        </div>
      )}
    />
  );
}
