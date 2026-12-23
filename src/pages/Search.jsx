import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieGrid from '../MovieGrid';
import Status from '../Status';
import { useTmdb } from '../tmdb';

export default function Search() {
  // The search lives in the address, so the back button and shared links work.
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const [text, setText] = useState(query);
  const { data, error } = useTmdb(query ? '/search/movie' : null, { query });

  const submit = (event) => {
    event.preventDefault();
    if (text.trim()) setParams({ q: text.trim() });
  };

  return (
    <>
      <form role="search" className="search" onSubmit={submit}>
        <input
          type="search"
          aria-label="Movie title"
          placeholder="Search for a movie"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      {query && !data && <Status error={error} />}
      {data?.results.length === 0 && <p className="status">No movies found for “{query}”.</p>}
      {data && <MovieGrid movies={data.results} />}
    </>
  );
}
