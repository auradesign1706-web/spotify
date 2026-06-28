import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import MusicPlayer from '../components/MusicPlayer';
import { getAlbumById } from '../api/music';

export default function AlbumDetail() {
  const { albumId } = useParams();
  const [album, setAlbum] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [nowPlaying, setNowPlaying] = useState(null);

  useEffect(() => {
    setLoading(true);
    getAlbumById(albumId)
      .then((data) => setAlbum(data.album))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [albumId]);

  return (
    <Layout showPlayer={!!nowPlaying}>
      <div className="page">
        <Link to="/albums" className="back-link">← Back to albums</Link>

        {loading && <p className="muted">Loading album…</p>}
        {error && <div className="alert alert-error">{error}</div>}

        {album && (
          <>
            <div className="album-hero">
              <div className="album-hero-art">💿</div>
              <div>
                <p className="album-type">Album</p>
                <h1>{album.title}</h1>
                <p className="album-artist">
                  {album.artist?.username || 'Unknown artist'}
                </p>
              </div>
            </div>

            <div className="track-list">
              <div className="track-list-header">
                <span>#</span>
                <span>Title</span>
                <span>Artist</span>
              </div>

              {(album.musics || []).length === 0 && (
                <p className="muted">This album has no tracks yet.</p>
              )}

              {(album.musics || []).map((music, index) => (
                <button
                  key={music._id}
                  type="button"
                  className={`track-row${nowPlaying?._id === music._id ? ' active' : ''}`}
                  onClick={() => setNowPlaying(music)}
                >
                  <span className="track-num">{index + 1}</span>
                  <span className="track-title">{music.title}</span>
                  <span className="track-artist">
                    {music.artist?.username || album.artist?.username || '—'}
                  </span>
                  <span className="track-play">▶</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <MusicPlayer track={nowPlaying} onClose={() => setNowPlaying(null)} />
    </Layout>
  );
}
