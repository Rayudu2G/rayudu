import { useEffect, useRef, useState } from "react";

export default function VideoPlayer({ show, onClose, onNext, onPrevious }) {
  const dialog = useRef(null);
  const video = useRef(null);
  const [message, setMessage] = useState("");
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => { if (element.open) element.close(); };
  }, []);
  useEffect(() => {
    const player = video.current;
    player.play().catch(() => setMessage("Press play in the video controls to start."));
  }, []);
  return (
    <dialog ref={dialog} className="player-dialog" onCancel={(event) => { event.preventDefault(); onClose(); }} aria-labelledby="player-title">
      <div className="player-heading"><h2 id="player-title">{show.title}</h2><button onClick={onClose} aria-label="Close player">✕</button></div>
      <video ref={video} src={show.video} poster={show.poster} controls autoPlay playsInline preload="metadata" onPlaying={() => setMessage("")} onError={() => setMessage(`Cannot load ${show.video}. Check the public/videos folder.`)} />
      <p role="status">{message || `${show.genre} · ${show.year} · 8-second demo preview`}</p>
      <div className="player-actions"><button onClick={onPrevious}>‹ Previous show</button><button onClick={onNext}>Next show ›</button></div>
    </dialog>
  );
}
