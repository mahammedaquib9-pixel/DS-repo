import { useMemo, useState } from "react";
import { Plus, Pencil, Trash2, X, Search } from "lucide-react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import Breadcrumbs from "./Breadcrumbs";

const STATUS_TONE = {
  Upcoming: "bg-blue-500/10 text-blue-300 border-blue-500/20",
  "In Progress": "bg-blue-500/10 text-blue-300 border-blue-500/20",
  Ongoing: "bg-amber-500/10 text-amber-300 border-amber-500/20",
  "Closing Soon": "bg-amber-500/10 text-amber-300 border-amber-500/20",
  Applied: "bg-amber-500/10 text-amber-300 border-amber-500/20",
  Completed: "bg-teal-500/10 text-teal-300 border-teal-500/20",
  Closed: "bg-slate-500/10 text-slate-300 border-slate-500/20",
  Open: "bg-teal-500/10 text-teal-300 border-teal-500/20",
  Planned: "bg-slate-500/10 text-slate-300 border-slate-500/20",
};

const inputClass =
  "w-full rounded-lg bg-slate-900/80 border border-white/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/50 placeholder:text-slate-600";

const emptyForm = (fields) =>
  Object.fromEntries(fields.map((f) => [f.name, f.type === "select" ? f.options[0] : ""]));

// Generic, reusable CRUD collection backed by localStorage. Used by
// Hackathon, Projects and Careers so every section can add, edit and delete
// entries without touching the rest of the library.
export default function CollectionPage({
  breadcrumb,
  eyebrow,
  title,
  description,
  icon: Icon,
  storageKey,
  fields,
  statusField,
  filterField,
  filterOptions,
  emptyTitle,
  emptyBody,
  addLabel = "Add entry",
  searchFields = ["title", "description"],
  before,
  after,
}) {
  const [items, setItems] = useLocalStorage(storageKey, []);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("newest");
  const [form, setForm] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = items.filter((item) => {
      const matchesQuery =
        !q || searchFields.some((key) => String(item[key] || "").toLowerCase().includes(q));
      const matchesFilter = filter === "All" || item[filterField] === filter;
      return matchesQuery && matchesFilter;
    });

    if (sort === "title-asc") result.sort((a, b) => String(a.title).localeCompare(String(b.title)));
    if (sort === "title-desc") result.sort((a, b) => String(b.title).localeCompare(String(a.title)));
    return result;
  }, [items, query, filter, sort, filterField, searchFields]);

  const openAdd = () => {
    setForm(emptyForm(fields));
    setEditingId(null);
    setError("");
  };

  const openEdit = (item) => {
    setForm({ ...emptyForm(fields), ...item });
    setEditingId(item.id);
    setError("");
  };

  const closeForm = () => {
    setForm(null);
    setEditingId(null);
    setError("");
  };

  const save = (event) => {
    event.preventDefault();
    const missing = fields.filter((f) => f.required && !String(form[f.name] || "").trim());
    if (missing.length) {
      setError(`Please fill: ${missing.map((f) => f.label).join(", ")}`);
      return;
    }

    if (editingId) {
      setItems(items.map((item) => (item.id === editingId ? { ...item, ...form } : item)));
    } else {
      const id = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
      setItems([{ id, ...form }, ...items]);
    }
    closeForm();
  };

  const remove = (item) => {
    if (window.confirm(`Delete "${item.title}"? This only removes this entry.`)) {
      setItems(items.filter((entry) => entry.id !== item.id));
    }
  };

  return (
    <div className="space-y-6">
      <Breadcrumbs items={breadcrumb} />

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          {Icon && (
            <span className="hidden sm:grid place-items-center w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 text-blue-300">
              <Icon className="w-5 h-5" />
            </span>
          )}
          <div>
            <p className="text-xs tracking-widest text-blue-400">{eyebrow}</p>
            <h1 className="text-3xl font-bold mt-1">{title}</h1>
            <p className="text-slate-400 mt-2 max-w-2xl text-sm">{description}</p>
          </div>
        </div>
        <button onClick={openAdd} className="btn-primary inline-flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" /> {addLabel}
        </button>
      </header>

      {typeof before === "function" ? before({ items, filter, setFilter }) : before}

      <div className="glass p-3 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            className={`${inputClass} pl-9`}
          />
        </div>
        {filterField && (
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className={`${inputClass} sm:w-52`}>
            {["All", ...filterOptions].map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        )}
        <select value={sort} onChange={(e) => setSort(e.target.value)} className={`${inputClass} sm:w-44`}>
          <option value="newest">Sort: Newest</option>
          <option value="title-asc">Sort: Title A–Z</option>
          <option value="title-desc">Sort: Title Z–A</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="glass p-10 text-center">
          <h2 className="font-semibold">{items.length === 0 ? emptyTitle : "No matching entries"}</h2>
          <p className="text-sm text-slate-400 mt-2 max-w-md mx-auto">
            {items.length === 0 ? emptyBody : "Try a different search or filter."}
          </p>
          {items.length === 0 && (
            <button onClick={openAdd} className="btn-ghost inline-flex items-center gap-2 mt-5 text-sm">
              <Plus className="w-4 h-4" /> {addLabel}
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((item) => (
            <article key={item.id} className="glass p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-semibold text-lg">{item.title}</h2>
                    {statusField && item[statusField] && (
                      <span className={`text-[10px] tracking-widest border rounded-full px-2 py-0.5 ${STATUS_TONE[item[statusField]] || STATUS_TONE.Planned}`}>
                        {item[statusField].toUpperCase()}
                      </span>
                    )}
                  </div>
                  {filterField && item[filterField] && (
                    <p className="text-[10px] tracking-widest text-purple-400 mt-1">{item[filterField].toUpperCase()}</p>
                  )}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button onClick={() => openEdit(item)} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition" aria-label={`Edit ${item.title}`}>
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => remove(item)} className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-white/10 transition" aria-label={`Delete ${item.title}`}>
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <dl className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-3">
                {fields
                  .filter((f) => f.name !== "title" && f.name !== statusField && f.name !== filterField && item[f.name])
                  .map((f) => (
                    <div key={f.name} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
                      <dt className="text-[10px] tracking-widest text-slate-500">{f.label.toUpperCase()}</dt>
                      <dd className="text-sm text-slate-300 mt-0.5 break-words">
                        {f.type === "url" ? (
                          <a href={item[f.name]} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">
                            {item[f.name]}
                          </a>
                        ) : f.type === "textarea" ? (
                          <span className="whitespace-pre-line">{item[f.name]}</span>
                        ) : (
                          item[f.name]
                        )}
                      </dd>
                    </div>
                  ))}
              </dl>
            </article>
          ))}
        </div>
      )}

      {typeof after === "function" ? after({ items, filter, setFilter }) : after}

      {form && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <form onSubmit={save} className="w-full max-w-lg max-h-[90vh] overflow-y-auto palette-panel p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-bold text-lg">{editingId ? "Edit entry" : addLabel}</h2>
              <button type="button" onClick={closeForm} className="p-1.5 rounded-lg hover:bg-white/10" aria-label="Close">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {fields.map((field) => (
                <label key={field.name} className="block">
                  <span className="block text-[10px] tracking-widest text-slate-500 mb-1">
                    {field.label.toUpperCase()}{field.required ? " *" : ""}
                  </span>
                  {field.type === "textarea" ? (
                    <textarea
                      value={form[field.name] || ""}
                      onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                      placeholder={field.placeholder}
                      rows={3}
                      className={inputClass}
                    />
                  ) : field.type === "select" ? (
                    <select
                      value={form[field.name] || ""}
                      onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                      className={inputClass}
                    >
                      {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                  ) : (
                    <input
                      type={field.type === "url" ? "url" : "text"}
                      value={form[field.name] || ""}
                      onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                      placeholder={field.placeholder}
                      className={inputClass}
                    />
                  )}
                </label>
              ))}
            </div>

            {error && <p className="text-xs text-rose-400 mt-3">{error}</p>}

            <div className="flex justify-end gap-2 mt-5">
              <button type="button" onClick={closeForm} className="btn-ghost text-sm">Cancel</button>
              <button type="submit" className="btn-primary text-sm">{editingId ? "Save changes" : "Add entry"}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
