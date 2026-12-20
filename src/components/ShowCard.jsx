export default function ShowCard({ show, onPlay }) {
  return (
    <article>
      <button className="poster-button" onClick={() => onPlay(show)} aria-label={`Play ${show.title}`}>
        <img src={show.poster} alt="" loading="lazy" />
        <span className="play-icon" aria-hidden="true">▶</span>
      </button>
      <h3>{show.title}</h3>
      <small>{show.year} · {show.genre}</small>
      <b>★ {show.rating}</b>
    </article>
  );
}
