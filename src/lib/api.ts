// src/lib/api.ts
const RAW_BASE = import.meta.env.VITE_API_BASE_URL ?? ''; // например: http://localhost:3000
const API_BASE = RAW_BASE.replace(/\/$/, '');             // убираем хвостовой слэш

async function requestJSON<T>(path: string, init?: RequestInit): Promise<T> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000); // 10s timeout

  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { Accept: 'application/json' },
      signal: ctrl.signal,
      ...init,
    });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export async function getProducts(active = true) {
  try {
    const q = active ? '?active=1' : '?active=0';
    return await requestJSON(`/api/products${q}`);
  } catch (e) {
    console.error('[getProducts] fetch failed:', e);
    return []; // фолбэк
  }
}

export async function getPartners() {
  try {
    return await requestJSON(`/api/partners`);
  } catch (e) {
    console.error('[getPartners] fetch failed:', e);
    return []; // фолбэк
  }
}

export async function getTeam() {
  try {
    return await requestJSON(`/api/team-members`);
  } catch (e) {
    console.error('[getTeam] fetch failed:', e);
    return []; // фолбэк
  }
}
