import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Menu,
  Search,
  Sparkles,
} from "lucide-react";
import Navbar from "./components/Navbar";
import ExamSidebar from "./components/ExamSidebar";
import ExamExpanded from "./components/ExamExpanded";
import ExamLogo from "./components/ExamLogo";
import ImageResizer from "./components/ImageResizer";
import ExamRequestModal from "./components/ExamRequestModal";
import { useCatalog } from "./hooks/useCatalog";
import { getExamName, getText } from "./translations";

function rankExam(exam, query) {
  const needle = query.trim().toLowerCase();
  if (!needle) return 0;
  const name = exam.name.toLowerCase();
  const fullName = (exam.fullName || "").toLowerCase();
  const category = (exam.category || "").toLowerCase();
  if (name === needle) return 4;
  if (name.startsWith(needle)) return 3;
  if (fullName.includes(needle) || category.includes(needle)) return 2;
  if (name.includes(needle)) return 1;
  return 0;
}

export default function App() {
  const { exams, loading, error } = useCatalog();
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  const [language, setLanguage] = useState(
    () => localStorage.getItem("language") || "en"
  );
  const [query, setQuery] = useState("");
  const [selectedExamId, setSelectedExamId] = useState(null);
  const [selectedRequirement, setSelectedRequirement] = useState(null);
  const [mobileExamsOpen, setMobileExamsOpen] = useState(false);
  const [requestOpen, setRequestOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("language", language);
  }, [language]);

  const searchResults = useMemo(() => {
    if (!query.trim()) return exams;
    return exams
      .map((exam) => ({ exam, rank: rankExam(exam, query) }))
      .filter(({ rank }) => rank > 0)
      .sort((a, b) => b.rank - a.rank)
      .map(({ exam }) => exam);
  }, [exams, query]);

  const selectedExam = exams.find((exam) => exam.id === selectedExamId) || null;
  const popularExams = exams.slice(0, 8);

  const selectExam = (id) => {
    setSelectedExamId(id);
    setSelectedRequirement(null);
    setMobileExamsOpen(false);
    setTimeout(() => {
      document.getElementById("exam-workspace")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 30);
  };

  const openProcessor = (requirement) => {
    setSelectedRequirement(requirement);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar
        theme={theme}
        setTheme={setTheme}
        language={language}
        setLanguage={setLanguage}
        onOpenExams={() => setMobileExamsOpen(true)}
      />

      <div className="flex">
        <main className="min-w-0 flex-1">
          <section className="border-b border-border bg-gradient-to-br from-primary/10 via-background to-amber-50/60 dark:to-slate-900">
            <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
              <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_0.65fr]">
                <div>
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card px-3 py-1 text-xs font-semibold text-primary">
                    <Sparkles size={14} />
                    {getText(language, "forExamApplication")}
                  </div>
                  <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                    {getText(language, "heroTitle")}
                    <span className="block text-primary">
                      {getText(language, "heroAccent")}
                    </span>
                  </h1>
                  <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
                    {getText(language, "heroDescription")}
                  </p>

                  <div className="mt-8 max-w-2xl rounded-2xl border border-border bg-card p-2 shadow-xl shadow-primary/5">
                    <div className="flex items-center gap-2">
                      <Search size={19} className="ml-3 text-muted-foreground" />
                      <input
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder={getText(language, "searchPlaceholder")}
                        className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm outline-none"
                      />
                      <button
                        onClick={() => {
                          if (searchResults[0]) selectExam(searchResults[0].id);
                        }}
                        disabled={!searchResults.length}
                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50"
                      >
                        {getText(language, "showExam")}
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                  {query && (
                    <p className="mt-3 text-xs text-muted-foreground">
                      {searchResults.length
                        ? getText(language, "examsFound", { count: searchResults.length })
                        : getText(language, "noExamFound")}
                    </p>
                  )}
                </div>

                <div className="hidden lg:block">
                  <div className="relative rounded-3xl border border-border bg-card p-6 shadow-2xl">
                    <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                      <span>Your photo</span>
                      <span>Ready to add</span>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-slate-200 to-slate-400" />
                      <div className="aspect-[4/5] rounded-2xl border-2 border-primary bg-gradient-to-br from-sky-100 to-blue-200" />
                    </div>
                    <div className="mt-5 flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-700">
                      <span>Size checked</span>
                      <CheckCircle2 size={17} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="mx-auto max-w-6xl px-5 py-10">
            {loading && (
              <div className="rounded-2xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
                {getText(language, "loading")}
              </div>
            )}

            {error && (
              <div className="flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
                <AlertTriangle size={19} className="shrink-0" />
                <div>
                  <p className="font-semibold">{getText(language, "loadError")}</p>
                  <p className="mt-1 text-xs">{error}</p>
                </div>
              </div>
            )}

            {!loading && !error && (
              <>
                <section className="mb-12">
                  <div className="mb-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-primary">
                        {getText(language, "popularExams")}
                      </p>
                      <h2 className="mt-1 text-2xl font-bold">
                        {getText(language, "chooseExam")}
                      </h2>
                    </div>
                    <button
                      onClick={() => setMobileExamsOpen(true)}
                      className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-semibold hover:bg-muted lg:hidden"
                    >
                      <Menu size={16} />
                      {getText(language, "seeAll")}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {popularExams.map((exam) => (
                      <button
                        key={exam.id}
                        onClick={() => selectExam(exam.id)}
                        className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                      >
                        <ExamLogo src={exam.logoUrl} name={exam.name} color={exam.color} size={42} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-semibold">
                            {getExamName(exam, language)}
                          </span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {exam.fullName}
                          </span>
                        </span>
                        <ArrowRight size={16} className="text-muted-foreground group-hover:text-primary" />
                      </button>
                    ))}
                  </div>
                </section>

                {selectedExam && (
                  <section id="exam-workspace" className="scroll-mt-20">
                    <ExamExpanded
                      exam={selectedExam}
                      onProcess={openProcessor}
                      language={language}
                    />
                  </section>
                )}
              </>
            )}

            <section className="mt-14">
              <div className="mb-6 text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  {getText(language, "photoTools")}
                </p>
                <h2 className="mt-1 text-2xl font-bold">
                  {getText(language, "makePhotoFit")}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {getText(language, "addPhotoChoose")}
                </p>
              </div>
              <ImageResizer language={language} />
            </section>

          </div>
        </main>

        {!loading && !error && (
          <ExamSidebar
            items={exams}
            selectedId={selectedExamId}
            onSelect={selectExam}
            language={language}
            mobileOpen={mobileExamsOpen}
            onClose={() => setMobileExamsOpen(false)}
          />
        )}
      </div>

      {selectedRequirement && selectedExam && (
        <div className="fixed inset-0 z-[70] overflow-y-auto bg-slate-950/60 p-3 sm:p-6">
          <div className="mx-auto max-w-4xl">
            <ImageResizer
              requirement={selectedRequirement}
              examName={selectedExam.name}
              language={language}
              onClose={() => setSelectedRequirement(null)}
            />
          </div>
        </div>
      )}

      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-7 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} NaukriPhoto. {getText(language, "footer")}
          </p>
          <p>{getText(language, "footerNote")}</p>
        </div>
      </footer>

      <div className="fixed bottom-5 right-5 z-40">
        <button
          onClick={() => setRequestOpen(true)}
          className="rounded-2xl border border-border bg-card px-4 py-3 text-sm font-semibold shadow-xl hover:border-primary/40"
        >
          {getText(language, "requestExam")}{" "}
          <span className="text-primary">{getText(language, "requestExamAction")}</span>
        </button>
      </div>

      {requestOpen && (
        <ExamRequestModal
          language={language}
          onClose={() => setRequestOpen(false)}
        />
      )}
    </div>
  );
}
