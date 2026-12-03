// Simpanan tempatan (localStorage) dengan pengendalian ralat — selamat untuk mod peribadi Safari
const P = 'sam:';

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(P + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save(key: string, value: unknown) {
  try {
    localStorage.setItem(P + key, JSON.stringify(value));
  } catch {
    /* storan penuh atau disekat */
  }
}

export function remove(key: string) {
  try {
    localStorage.removeItem(P + key);
  } catch {
    /* abaikan */
  }
}
