import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { getAllAlbums } from '../api/music';

export default function Albums() {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getAllAlbums()
      .then((data) => setAlbums(data.album || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <div className="page">
        <div className="page-header">
          <h1>Albums</h1>
          <p>Browse curated collections from artists</p>
        </div>

        {loading && <p className="muted">Loading albums…</p>}
        {error && <div className="alert alert-error">{error}</div>}

        {!loading && !error && albums.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon">💿</span>
            <h2>No albums yet</h2>
            <p>Artists haven&apos;t published any albums yet.</p>
          </div>
        )}

        <div className="album-grid">
          {albums.map((album) => (
            <Link key={album._id} to={`/albums/${album._id}`} className="album-card">
              <div className="album-card-art">
                <span>💿</span>
              </div>
              <div className="album-card-info">
                <h3>{album.title}</h3>
                <p>{album.artist?.username || 'Unknown artist'}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
