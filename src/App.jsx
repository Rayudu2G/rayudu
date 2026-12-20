import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import VideoPlayer from "./components/VideoPlayer";
import { shows } from "./data/shows";

export default function App() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  function changeShow(step) {
    setSelected(current => shows[(shows.findIndex(s => s.id === current.id) + step + shows.length) % shows.length]);
  }
  const query = search.trim().toLowerCase();
  const matches = shows.filter((s) =>
    (s.title + " " + s.genre).toLowerCase().includes(query),
  );
  return (
    <div id="home">
      <Navbar onSearch={setSearch} search={search} />
      <main>
        <Hero show={shows[0]} onPlay={setSelected} />
        {query ? (
          matches.length ? (
            <ShowRow onPlay={setSelected} title="Search results" shows={matches} />
          ) : (
            <p className="shelf">No shows found.</p>
          )
        ) : (
          <>
            <ShowRow onPlay={setSelected}
              title="Trending Now"
              shows={shows.filter((s) => s.trending)}
            />
            <ShowRow onPlay={setSelected}
              title="Comedy"
              shows={shows.filter((s) => s.genre === "Comedy")}
            />
            <ShowRow onPlay={setSelected}
              title="Top Rated"
              shows={shows
                .filter((s) => s.rating >= 8.5)
                .sort((a, b) => b.rating - a.rating)}
            />
          </>
        )}
      </main>
      {selected && <VideoPlayer key={selected.id} show={selected} onClose={() => setSelected(null)} onNext={() => changeShow(1)} onPrevious={() => changeShow(-1)} />}
    </div>
  );
}
