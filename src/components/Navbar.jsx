import { useState } from "react";
import {
  History,
  Phone,
  Heart,
  HelpCircle,
  Menu,
  X,
  Search,
  Moon,
  Sun,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Past Exams", icon: <History size={15} /> },
  { label: "Contact Us", icon: <Phone size={15} /> },
  { label: "Support Us", icon: <Heart size={15} /> },
  { label: "Help", icon: <HelpCircle size={15} /> },
];

export default function Navbar({ theme, setTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4">

        {/* Logo */}
        <div className="flex items-center shrink-0">
          <img
            src="/logos/logo.png"
            alt="NaukariPhoto"
            className="h-14 w-auto object-contain"
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              {link.icon}
              {link.label}
            </button>
          ))}
        </nav>

        {/* Search + Dark Mode */}
        <div className="hidden md:flex items-center gap-3">

          {/* Search */}
          <div className="flex items-center px-3 py-2 rounded-xl border border-border bg-card shadow-sm focus-within:ring-2 focus-within:ring-primary transition-colors">
            <Search
              size={16}
              className="text-muted-foreground mr-2"
            />

            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground w-28"
            />
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() =>
              setTheme(theme === "light" ? "dark" : "light")
            }
            className="p-2 rounded-xl border border-border bg-card hover:bg-muted transition-colors duration-300"
            aria-label="Toggle theme"
          >
            {theme === "light" ? (
              <Moon size={19} />
            ) : (
              <Sun size={19} />
            )}
          </button>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-muted transition"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-card px-4 py-3 flex flex-col gap-1 transition-colors duration-300">

          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted text-left transition-colors"
            >
              {link.icon}
              {link.label}
            </button>
          ))}

          {/* Mobile Theme Toggle */}
          <button
            onClick={() =>
              setTheme(theme === "light" ? "dark" : "light")
            }
            className="flex items-center gap-2 mt-2 px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            {theme === "light" ? (
              <>
                <Moon size={18} />
                Dark Mode
              </>
            ) : (
              <>
                <Sun size={18} />
                Light Mode
              </>
            )}
          </button>

        </div>
      )}
    </header>
  );
}