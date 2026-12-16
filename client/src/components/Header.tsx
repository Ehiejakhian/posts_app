import { Moon, Search, Sun } from "lucide-react";
import { Link } from "react-router-dom";

type HeaderProps = {
  pageName: string;
  searchQuery: string;
  isDarkMode: boolean;
  onSearch: (value: string) => void;
  onToggleTheme: () => void;
};

function Header({
  pageName,
  searchQuery,
  isDarkMode,
  onSearch,
  onToggleTheme,
}: HeaderProps) {
  return (
    <header className="topbar">
      <Link className="mobile-brand" to="/" aria-label="Mono Journal home">
        <span className="brand-mark" aria-hidden="true">M.</span>
        <span className="brand-name">mono<span>journal</span></span>
      </Link>
      <div className="topbar-context">
        <span className="topbar-kicker">MONO / JOURNAL</span>
        <span className="topbar-divider">/</span>
        <span>{pageName}</span>
      </div>
      <div className="topbar-tools">
        <label className="search-field">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">Search posts</span>
          <input
            type="search"
            placeholder="Search stories..."
            value={searchQuery}
            onChange={(event) => onSearch(event.target.value)}
          />
        </label>
        <button
          aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
          aria-pressed={isDarkMode}
          className="theme-toggle"
          onClick={onToggleTheme}
          title={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
          type="button"
        >
          {isDarkMode ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}

export default Header;
