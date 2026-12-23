import { Link } from 'react-router-dom';
import { poster } from './tmdb';

export default function MovieGrid({ movies }) {
  return (
    <ul className="grid">
      {movies.map((movie) => (
        <li key={movie.id}>
          <Link to={`/movie/${movie.id}`} className="card">
            {movie.poster_path
              ? <img src={poster(movie.poster_path)} alt="" loading="lazy" />
              : <div className="no-poster">No poster</div>}
            <h3>{movie.title}</h3>
            <p>{movie.release_date?.slice(0, 4) || 'No date'} · ★ {movie.vote_average?.toFixed(1) ?? '–'}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
