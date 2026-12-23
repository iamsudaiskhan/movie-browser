# Movie Browser

[![tests](https://github.com/iamsudaiskhan/movie-browser/actions/workflows/tests.yml/badge.svg)](https://github.com/iamsudaiskhan/movie-browser/actions/workflows/tests.yml)

Browse and search movies with live data from [TMDB](https://www.themoviedb.org). Built with React and Vite.

![The movie grid](docs/movies.png)

*The screenshot uses made-up movies and posters.*

## Run it

You need a free API key from [TMDB](https://www.themoviedb.org/settings/api).

```bash
npm install
cp .env.example .env    # then put your key in .env
npm run dev
```

The key ends up in the browser, as in any app without a server. That is fine for a demo, but use your own key and keep `.env` out of Git.

## What it does

- Four lists: popular, in cinemas, top rated and coming soon
- Search by title. The search is part of the address, so links and the back button work.
- A page for each movie, with genres, length and rating
- Clear messages for a missing key, a failed request or no results

All requests go through one hook, `useTmdb` in `src/tmdb.js`. It cancels the old request when you switch lists or search again, so a slow answer cannot replace a newer one.

## Tests

```bash
npm test
```

The tests use fake TMDB answers, so they need no key.

## Credits

Built by Sudais Khan and Maryam Rasheed as a web development course project, and later rebuilt with Vite and tests.

This product uses the TMDB API but is not endorsed or certified by TMDB.
