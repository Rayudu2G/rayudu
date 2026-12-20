import { useRef } from "react";
import ShowCard from "./ShowCard";

export default function ShowRow({ title, shows, onPlay }) {
  const row = useRef(null);
  function slide(direction) {
    row.current.scrollBy({
      left: direction * row.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  }
  return (
    <section className="shelf" id={title.toLowerCase().split(" ")[0]}>
      <div className="heading">
        <h2>{title}</h2>
        <button aria-label={"Previous in " + title} onClick={() => slide(-1)}>
          ‹
        </button>
        <button aria-label={"Next in " + title} onClick={() => slide(1)}>
          ›
        </button>
      </div>
      <div className="row" ref={row}>
        {shows.map((show) => (
          <ShowCard key={show.id} show={show} onPlay={onPlay} />
        ))}
      </div>
    </section>
  );
}
