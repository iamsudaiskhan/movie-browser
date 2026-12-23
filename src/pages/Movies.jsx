import { useState } from 'react';
import MovieGrid from '../MovieGrid';
import Status from '../Status';
import { useTmdb } from '../tmdb';

const LISTS = [
  ['popular', 'Popular'],
  ['now_playing', 'In cinemas'],
  ['top_rated', 'Top rated'],
  ['upcoming', 'Coming soon'],
];

export default function Movies() {
  const [list, setList] = useState('popular');
  const { data, error } = useTmdb(`/movie/${list}`);
  return (
    <>
      <div className="tabs">
        {LISTS.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={id === list} onClick={() => setList(id)}>{label}</button>
        ))}
      </div>
      {data ? <MovieGrid movies={data.results} /> : <Status error={error} />}
    </>
  );
}
