import { apiFetch } from './client';

export function getAllMusics() {
  return apiFetch('/music/');
}

export function getArtistMusics() {
  return apiFetch('/music/artist');
}

export function getAllAlbums() {
  return apiFetch('/music/album');
}

export function getAlbumById(albumId) {
  return apiFetch(`/music/albums/${albumId}`);
}

export function uploadMusic(title, file) {
  const formData = new FormData();
  formData.append('title', title);
  formData.append('music', file);

  return apiFetch('/music/upload', {
    method: 'POST',
    body: formData,
  });
}

export function createAlbum(title, musics) {
  return apiFetch('/music/album', {
    method: 'POST',
    body: JSON.stringify({ title, musics }),
  });
}
