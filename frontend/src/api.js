const API = 'http://localhost:4000/api';

let _token = localStorage.getItem('token') || '';

export function setToken(t) {
  _token = t;
  localStorage.setItem('token', t);
}

export async function api(path, { method='GET', body } = {}) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...( _token ? { Authorization: `Bearer ${_token}` } : {} )
    },
    body: body ? JSON.stringify(body) : undefined
  });
  let json;
  try { json = await res.json(); } catch(e){ json = null; }
  if (!res.ok) {
    // Prefer detailed validation messages if present
    if (json && Array.isArray(json.errors)) {
      const msg = json.errors.map(e => e.msg).join('\n');
      throw new Error(msg || 'Request failed');
    }
    if (json && json.error) {
      throw new Error(json.error);
    }
    throw new Error('Request failed');
  }
  return json;
}
