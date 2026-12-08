import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { searchAll, getPaletteItems } from "../data/searchIndex";

export default function SearchBar({ placeholder = "Search pages, experiments, modules...", autoFocus = false, onOpenChange }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(getPaletteItems());
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const boxRef = useRef(null);
  const inputRef = useRef(null);

  const refresh = (value) => {
    setResults(value.trim() ? searchAll(value).slice(0, 12) : getPaletteItems());
    setActive(0);
  };

  useEffect(() => {
    const isVisible = () => boxRef.current && boxRef.current.offsetParent !== null;

    const onShortcut = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        if (!isVisible()) return;
        e.preventDefault();
        refresh(query);
        setOpen(true);
        inputRef.current?.focus();
      }
    };
    const onClickOutside = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };

    document.addEventListener("keydown", onShortcut);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onShortcut);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [query]);

  useEffect(() => {
    if (!autoFocus) return;
    refresh(query);
    setOpen(true);
    inputRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoFocus]);

  useEffect(() => { onOpenChange?.(open); }, [open, onOpenChange]);

  const go = (item) => { navigate(item.path); setQuery(""); setOpen(false); };

  const onKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === "Enter" && results[active]) go(results[active]);
    if (e.key === "Escape") { setOpen(false); e.currentTarget.blur(); }
  };

  return (
    <div ref={boxRef} className="relative w-full">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
      <input
        ref={inputRef}
        value={query}
        onChange={(e) => { setQuery(e.target.value); refresh(e.target.value); setOpen(true); }}
        onKeyDown={onKey}
        onFocus={() => { refresh(query); setOpen(true); }}
        placeholder={placeholder}
        aria-label="Global search"
        className="w-full pl-11 pr-20 py-3 rounded-xl glass bg-transparent outline-none focus:ring-2 focus:ring-blue-500/50 placeholder:text-slate-500"
      />
      {query ? (
        <button aria-label="Clear search" onClick={() => { setQuery(""); refresh(""); setOpen(false); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      ) : (
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-1 text-[10px] tracking-widest text-slate-500">
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5">Ctrl</kbd>
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5">K</kbd>
        </span>
      )}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.15 }} className="absolute z-50 w-full mt-2 palette-panel shadow-2xl max-h-[70vh] overflow-y-auto">
            {results.length === 0 ? (
              <p className="p-4 text-sm text-slate-400">No results found. Try another search.</p>
            ) : (
              results.map((r, i) => (
                <div key={`${r.group || "result"}-${r.type}-${r.path}-${i}`}>
                  {r.group && (i === 0 || results[i - 1].group !== r.group) && (
                    <p className="px-4 pt-3 pb-1 text-[10px] tracking-widest text-slate-500">{r.group.toUpperCase()}</p>
                  )}
                  <button
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(r)}
                    className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition ${i === active ? "bg-white/10" : ""}`}
                  >
                    <span>
                      <span className="block font-medium">{r.label}</span>
                      <span className="block text-xs text-slate-400">{r.sub}</span>
                    </span>
                    <span className="shrink-0 text-[10px] tracking-widest text-blue-400 border border-blue-400/30 rounded-full px-2 py-0.5">{r.type}</span>
                  </button>
                </div>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
