import { useParams } from 'react-router-dom';
import Status from '../Status';
import { poster, useTmdb } from '../tmdb';

export default function MovieDetail() {
  const { id } = useParams();
  const { data: movie, error } = useTmdb(`/movie/${id}`);
  if (!movie) return <Status error={error} />;
  return (
    <article className="detail">
      {movie.poster_path && <img src={poster(movie.poster_path, 500)} alt="" />}
      <div>
        <h2>{movie.title}</h2>
        <p className="facts">
          {[
            movie.release_date,
            movie.runtime ? `${movie.runtime} min` : null,
            movie.genres?.map((genre) => genre.name).join(', '),
          ].filter(Boolean).join(' · ')}
        </p>
        <p>{movie.overview || 'No description yet.'}</p>
        <p>★ {movie.vote_average?.toFixed(1)} from {movie.vote_count?.toLocaleString('en')} votes</p>
      </div>
    </article>
  );
}
