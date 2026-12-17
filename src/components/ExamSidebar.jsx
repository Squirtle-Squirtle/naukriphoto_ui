import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import ExamLogo from "./ExamLogo";
import { getExamFullName, getExamName, getText } from "../translations";

function ExamList({ items, selectedId, onSelect, query, setQuery, language }) {
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((item) =>
      [item.name, item.fullName, item.hindiName, item.hindiFullName, item.category]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(needle))
    );
  }, [items, query]);

  return (
    <>
      <div className="p-4 border-b border-border">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={getText(language, "searchPlaceholder")}
            className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-9 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        {filtered.length === 0 ? (
          <p className="p-6 text-center text-sm text-muted-foreground">
            {getText(language, "noExamFound")} “{query}”.
          </p>
        ) : (
          <div className="space-y-1">
            {filtered.map((exam) => (
              <button
                key={exam.id}
                onClick={() => onSelect(exam.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
                  selectedId === exam.id
                    ? "bg-primary/10 text-primary"
                    : "hover:bg-muted"
                }`}
              >
                <ExamLogo src={exam.logoUrl} name={exam.name} color={exam.color} size={34} />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">
                    {getExamName(exam, language)}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {getExamFullName(exam, language)}
                  </span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="border-t border-border px-4 py-3 text-center text-xs text-muted-foreground">
        {filtered.length} of {items.length} exams
      </div>
    </>
  );
}

export default function ExamSidebar({
  items,
  selectedId,
  onSelect,
  mobileOpen,
  onClose,
  language,
}) {
  const [query, setQuery] = useState("");

  const select = (id) => {
    onSelect(id);
    onClose?.();
  };

  return (
    <>
      <aside className="hidden lg:flex w-72 shrink-0 h-[calc(100vh-4rem)] sticky top-16 flex-col border-l border-border bg-card">
        <ExamList
          items={items}
          selectedId={selectedId}
          onSelect={select}
          query={query}
          setQuery={setQuery}
          language={language}
        />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            className="absolute inset-0 bg-slate-950/40"
            onClick={onClose}
            aria-label="Close examination menu"
          />
          <aside className="absolute inset-y-0 left-0 flex w-[88%] max-w-sm flex-col bg-card shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <h2 className="font-bold">{getText(language, "allExams")}</h2>
              <button onClick={onClose} className="rounded-lg p-2 hover:bg-muted" aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <ExamList
              items={items}
              selectedId={selectedId}
              onSelect={select}
              query={query}
              setQuery={setQuery}
              language={language}
            />
          </aside>
        </div>
      )}
    </>
  );
}
