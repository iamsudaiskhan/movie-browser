import { NavLink, Route, Routes } from 'react-router-dom';
import MovieDetail from './pages/MovieDetail';
import Movies from './pages/Movies';
import Search from './pages/Search';

export default function App() {
  return (
    <>
      <header>
        <h1>Movie Browser</h1>
        <nav>
          <NavLink to="/">Movies</NavLink>
          <NavLink to="/search">Search</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Movies />} />
          <Route path="/search" element={<Search />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="*" element={<p className="status">This page does not exist.</p>} />
        </Routes>
      </main>
      <footer>
        Built by Sudais Khan and Maryam Rasheed. This product uses the TMDB API but is not endorsed or certified by TMDB.
      </footer>
    </>
  );
}
