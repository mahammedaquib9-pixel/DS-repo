import { Trophy } from "lucide-react";
import CollectionPage from "../components/CollectionPage";
import { COLLECTION_KEYS, HACKATHON_STATUSES, hackathonFields } from "../data/collections";

const STATUS_META = {
  Upcoming: "Deadlines to watch",
  Ongoing: "Happening now",
  Completed: "Results and certificates",
};

export default function Hackathon() {
  return (
    <CollectionPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Hackathon" }]}
      eyebrow="EVENTS"
      title="Hackathon"
      description="Track upcoming, ongoing and completed hackathons with deadlines, problem statements, team details, submissions and results."
      icon={Trophy}
      storageKey={COLLECTION_KEYS.hackathons}
      fields={hackathonFields}
      statusField="status"
      filterField="status"
      filterOptions={HACKATHON_STATUSES}
      emptyTitle="No hackathons added yet"
      emptyBody="Add an event to keep its deadline, problem statement, team, submission link and result in one place."
      addLabel="Add hackathon"
      searchFields={["title", "problem", "team", "result", "mode"]}
      before={({ items, filter, setFilter }) => (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {HACKATHON_STATUSES.map((status) => {
            const count = items.filter((item) => item.status === status).length;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(filter === status ? "All" : status)}
                className={`glass p-4 text-left transition hover:bg-white/10 ${filter === status ? "ring-1 ring-blue-500/50" : ""}`}
              >
                <p className="text-[10px] tracking-widest text-slate-500">{status.toUpperCase()}</p>
                <p className="text-xl font-bold mt-1">{count}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{STATUS_META[status]}</p>
              </button>
            );
          })}
        </div>
      )}
    />
  );
}
