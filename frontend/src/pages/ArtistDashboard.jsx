import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { createAlbum, getArtistMusics, uploadMusic } from '../api/music';

export default function ArtistDashboard() {
  const [musics, setMusics] = useState([]);
  const [uploadForm, setUploadForm] = useState({ title: '', file: null });
  const [albumForm, setAlbumForm] = useState({ title: '', selectedMusics: [] });
  const [uploadLoading, setUploadLoading] = useState(false);
  const [albumLoading, setAlbumLoading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState('');
  const [albumMessage, setAlbumMessage] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [albumError, setAlbumError] = useState('');

  const refreshMusics = () => {
    getArtistMusics()
      .then((data) => setMusics(data.musics || []))
      .catch(() => setMusics([]));
  };

  useEffect(() => {
    refreshMusics();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!uploadForm.file) {
      setUploadError('Please select an audio file');
      return;
    }
    setUploadLoading(true);
    setUploadError('');
    setUploadMessage('');
    try {
      await uploadMusic(uploadForm.title, uploadForm.file);
      setUploadMessage('Track uploaded successfully!');
      setUploadForm({ title: '', file: null });
      e.target.reset();
      refreshMusics();
    } catch (err) {
      setUploadError(err.message);
    } finally {
      setUploadLoading(false);
    }
  };

  const handleCreateAlbum = async (e) => {
    e.preventDefault();
    if (albumForm.selectedMusics.length === 0) {
      setAlbumError('Select at least one track for the album');
      return;
    }
    setAlbumLoading(true);
    setAlbumError('');
    setAlbumMessage('');
    try {
      await createAlbum(albumForm.title, albumForm.selectedMusics);
      setAlbumMessage('Album created successfully!');
      setAlbumForm({ title: '', selectedMusics: [] });
    } catch (err) {
      setAlbumError(err.message);
    } finally {
      setAlbumLoading(false);
    }
  };

  const toggleMusicSelection = (musicId) => {
    setAlbumForm((prev) => ({
      ...prev,
      selectedMusics: prev.selectedMusics.includes(musicId)
        ? prev.selectedMusics.filter((id) => id !== musicId)
        : [...prev.selectedMusics, musicId],
    }));
  };

  return (
    <Layout>
      <div className="page">
        <div className="page-header">
          <h1>Artist Dashboard</h1>
          <p>Upload tracks and build albums for your listeners</p>
        </div>

        <div className="dashboard-grid">
          <section className="dashboard-card">
            <h2>Upload a track</h2>
            <form onSubmit={handleUpload} className="dashboard-form">
              {uploadError && <div className="alert alert-error">{uploadError}</div>}
              {uploadMessage && <div className="alert alert-success">{uploadMessage}</div>}

              <label>
                Track title
                <input
                  type="text"
                  value={uploadForm.title}
                  onChange={(e) => setUploadForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Song name"
                  required
                />
              </label>

              <label>
                Audio file
                <input
                  type="file"
                  accept="audio/*"
                  onChange={(e) =>
                    setUploadForm((p) => ({ ...p, file: e.target.files?.[0] || null }))
                  }
                  required
                />
              </label>

              <button type="submit" className="btn btn-primary" disabled={uploadLoading}>
                {uploadLoading ? 'Uploading…' : 'Upload track'}
              </button>
            </form>
          </section>

          <section className="dashboard-card">
            <h2>Create an album</h2>
            <form onSubmit={handleCreateAlbum} className="dashboard-form">
              {albumError && <div className="alert alert-error">{albumError}</div>}
              {albumMessage && <div className="alert alert-success">{albumMessage}</div>}

              <label>
                Album title
                <input
                  type="text"
                  value={albumForm.title}
                  onChange={(e) => setAlbumForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Album name"
                  required
                />
              </label>

              <fieldset className="music-select-fieldset">
                <legend>Select tracks</legend>
                {musics.length === 0 ? (
                  <p className="muted">Upload tracks first to add them to an album.</p>
                ) : (
                  musics.map((music) => (
                    <label key={music._id} className="checkbox-row">
                      <input
                        type="checkbox"
                        checked={albumForm.selectedMusics.includes(music._id)}
                        onChange={() => toggleMusicSelection(music._id)}
                      />
                      {music.title}
                    </label>
                  ))
                )}
              </fieldset>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={albumLoading || musics.length === 0}
              >
                {albumLoading ? 'Creating…' : 'Create album'}
              </button>
            </form>
          </section>
        </div>

        <section className="dashboard-card your-tracks">
          <h2>Your uploaded tracks</h2>
          {musics.length === 0 ? (
            <p className="muted">No tracks uploaded yet.</p>
          ) : (
            <ul className="track-summary-list">
              {musics.map((music) => (
                <li key={music._id}>
                  <span className="track-summary-title">{music.title}</span>
                  <audio controls src={music.uri} preload="none" className="mini-audio" />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </Layout>
  );
}
