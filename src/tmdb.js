import { useEffect, useState } from 'react';

const BASE = 'https://api.themoviedb.org/3';

export const poster = (path, width = 342) => (path ? `https://image.tmdb.org/t/p/w${width}${path}` : null);

/** Load a TMDB path. Pass null to load nothing. Returns { data, error }. */
export function useTmdb(path, params = {}) {
  const query = new URLSearchParams(params).toString();
  const [state, setState] = useState({ data: null, error: null });

  useEffect(() => {
    setState({ data: null, error: null });
    if (!path) return undefined;
    const key = import.meta.env.VITE_TMDB_KEY;
    if (!key) {
      setState({ data: null, error: 'Add your TMDB key to the .env file. See the README.' });
      return undefined;
    }
    // Cancel the old request when the path or the search changes.
    const controller = new AbortController();
    fetch(`${BASE}${path}?api_key=${key}&${query}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(res.status === 404 ? 'This movie was not found.' : 'TMDB could not be reached.');
        return res.json();
      })
      .then((data) => setState({ data, error: null }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ data: null, error: err.message });
      });
    return () => controller.abort();
  }, [path, query]);

  return state;
}
