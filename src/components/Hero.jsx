export default function Hero({ show, onPlay }) {
  return (
    <section className="hero" style={{backgroundImage: `url(${show.poster})`}}>
      <div className="copy">
        <strong>FEATURED SERIES</strong>
        <h1>{show.title}</h1>
        <div className="meta"><b>★ {show.rating}</b> · {show.year} · {show.genre}</div>
        <p>Stranded in a dying solar system, a lone astronaut picks up a distress call from Earth. It’s his own voice.</p>
        <button onClick={() => onPlay(show)}>▶ Play preview</button>
      </div>
    </section>
  );
}
