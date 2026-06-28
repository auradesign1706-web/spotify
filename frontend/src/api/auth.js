import { apiFetch } from './client';

export function register({ username, email, password, role }) {
  return apiFetch('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ username, email, password, role }),
  });
}

export function login({ username, email, password }) {
  return apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, email, password }),
  });
}

export function logout() {
  return apiFetch('/auth/logout', { method: 'POST' });
}
