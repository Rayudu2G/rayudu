export default function Navbar({ onSearch, search }) {
  return (
    <header>
      <a href="#home" onClick={() => onSearch("")} className="brand">
        <i />
        StreamVibe
      </a>
      <nav>
        <a href="#home" onClick={() => onSearch("")}>Home</a>
        <a href="#trending" onClick={() => onSearch("")}>Trending</a>
        <a href="#comedy" onClick={() => onSearch("")}>Comedy</a>
      </nav>
      <label>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="M15 15l6 6" />
        </svg>
        <input
          type="search"
          value={search}
          placeholder="Search shows"
          aria-label="Search shows"
          onChange={(e) => onSearch(e.target.value)}
        />
      </label>
    </header>
  );
}
