import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import MusicPlayer from '../components/MusicPlayer';
import { getAllMusics } from '../api/music';

export default function Home() {
  const [musics, setMusics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [nowPlaying, setNowPlaying] = useState(null);

  useEffect(() => {
    getAllMusics()
      .then((data) => setMusics(data.musics || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout showPlayer={!!nowPlaying}>
      <div className="page">
        <div className="page-header">
          <h1>Discover Music</h1>
          <p>Stream tracks from artists on SoundWave</p>
        </div>

        {loading && <p className="muted">Loading tracks…</p>}
        {error && <div className="alert alert-error">{error}</div>}

        {!loading && !error && musics.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon">🎵</span>
            <h2>No tracks yet</h2>
            <p>Artists haven&apos;t uploaded any music yet. Check back soon!</p>
          </div>
        )}

        <div className="music-grid">
          {musics.map((music) => (
            <button
              key={music._id}
              type="button"
              className={`music-card${nowPlaying?._id === music._id ? ' active' : ''}`}
              onClick={() => setNowPlaying(music)}
            >
              <div className="music-card-art">
                <span>♪</span>
              </div>
              <div className="music-card-info">
                <h3>{music.title}</h3>
                <p>{music.artist?.username || 'Unknown artist'}</p>
              </div>
              <span className="play-indicator">▶</span>
            </button>
          ))}
        </div>
      </div>

      <MusicPlayer track={nowPlaying} onClose={() => setNowPlaying(null)} />
    </Layout>
  );
}
