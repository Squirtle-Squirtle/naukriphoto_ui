import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { getText } from "../translations";

export default function Navbar({
  theme,
  setTheme,
  language,
  setLanguage,
  onOpenExams,
}) {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <button onClick={() => scrollTo("root")} className="flex items-center">
          <img src="/logos/naukriphoto-logo.svg" alt="NaukriPhoto" className="h-12 w-auto" />
        </button>

        <nav className="hidden items-center gap-2 md:flex">
          <button onClick={() => scrollTo("root")} className="rounded-lg px-3 py-2 text-sm hover:bg-muted">
            {getText(language, "home")}
          </button>
          <button onClick={onOpenExams} className="rounded-lg px-3 py-2 text-sm hover:bg-muted">
            {getText(language, "allExams")}
          </button>
          <button onClick={() => scrollTo("image-tools")} className="rounded-lg px-3 py-2 text-sm hover:bg-muted">
            {getText(language, "photoTools")}
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLanguage(language === "en" ? "hi" : "en")}
            className="rounded-lg border border-border px-3 py-2 text-sm font-semibold hover:bg-muted"
            aria-label={getText(language, "language")}
          >
            {getText(language, "language")}
          </button>
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="rounded-lg p-2 hover:bg-muted"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 hover:bg-muted md:hidden"
            aria-label="Toggle navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-card px-5 py-3 md:hidden">
          <button onClick={() => scrollTo("root")} className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-muted">
            {getText(language, "home")}
          </button>
          <button onClick={() => { onOpenExams(); setOpen(false); }} className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-muted">
            {getText(language, "allExams")}
          </button>
          <button onClick={() => scrollTo("image-tools")} className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-muted">
            {getText(language, "photoTools")}
          </button>
        </div>
      )}
    </header>
  );
}
