import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

const movie = { id: 7, title: 'Test Movie', release_date: '2020-05-01', vote_average: 7.25, poster_path: null };
let requests;

function mockTmdb(answer) {
  requests = [];
  vi.stubGlobal('fetch', vi.fn(async (url) => {
    requests.push(new URL(url));
    return answer(new URL(url));
  }));
}

const json = (data, status = 200) => ({ ok: status === 200, status, json: async () => data });
const open = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

test('shows popular movies and switches lists', async () => {
  mockTmdb(() => json({ results: [movie] }));
  open('/');
  expect(await screen.findByText('Test Movie')).toBeTruthy();
  expect(screen.getByText(/2020 · ★ 7\.3/)).toBeTruthy();
  await userEvent.click(screen.getByRole('button', { name: 'Top rated' }));
  await screen.findByText('Test Movie');
  expect(requests.map((r) => r.pathname)).toEqual(['/3/movie/popular', '/3/movie/top_rated']);
});

test('searches with Enter and escapes the text', async () => {
  mockTmdb(() => json({ results: [] }));
  open('/search');
  expect(requests).toEqual([]);
  await userEvent.type(screen.getByRole('searchbox'), 'fast & furious{Enter}');
  expect(await screen.findByText(/No movies found/)).toBeTruthy();
  expect(requests[0].searchParams.get('query')).toBe('fast & furious');
});

test('opens a movie from the grid', async () => {
  mockTmdb((url) => json(url.pathname.endsWith('/7')
    ? { ...movie, runtime: 90, genres: [{ name: 'Drama' }], overview: 'A story.', vote_count: 1200 }
    : { results: [movie] }));
  open('/');
  await userEvent.click(await screen.findByRole('link', { name: /Test Movie/ }));
  expect(await screen.findByText('A story.')).toBeTruthy();
  expect(screen.getByText('2020-05-01 · 90 min · Drama')).toBeTruthy();
});

test('explains a failed request', async () => {
  mockTmdb(() => json({}, 404));
  open('/movie/1');
  expect((await screen.findByRole('alert')).textContent).toBe('This movie was not found.');
});

test('asks for a key when there is none', async () => {
  vi.stubEnv('VITE_TMDB_KEY', '');
  mockTmdb(() => json({ results: [] }));
  open('/');
  expect((await screen.findByRole('alert')).textContent).toMatch(/TMDB key/);
  expect(requests).toEqual([]);
});
