export default function MusicPlayer({ track, onClose }) {
  if (!track) return null;

  return (
    <div className="music-player">
      <div className="player-track-info">
        <div className="player-art">♪</div>
        <div>
          <p className="player-title">{track.title}</p>
          <p className="player-artist">
            {track.artist?.username || 'Unknown artist'}
          </p>
        </div>
      </div>
      <audio controls autoPlay src={track.uri} className="player-audio">
        Your browser does not support audio playback.
      </audio>
      <button type="button" className="btn btn-ghost player-close" onClick={onClose}>
        ✕
      </button>
    </div>
  );
}
