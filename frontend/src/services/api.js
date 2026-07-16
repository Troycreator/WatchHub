const API_URL = "http://127.0.0.1:8000";

export async function apiRequest(
  endpoint,
  method = "GET",
  token = null,
  body = null
) {
  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json();
}

/* ---------------------------
   TMDb API
---------------------------- */

export const searchMedia = (query) =>
  apiRequest(`/search?query=${encodeURIComponent(query)}`);

export const getTrending = () =>
  apiRequest("/search/trending");

export const getPopularMovies = () =>
  apiRequest("/search/movies/popular");

export const getPopularTV = () =>
  apiRequest("/search/tv/popular");

export const getTopRatedMovies = () =>
  apiRequest("/search/movies/top-rated");

export const getNowPlaying = () =>
  apiRequest("/search/movies/now-playing");

export const getMovieDetails = (id) =>
  apiRequest(`/search/movie/${id}`);

export const getTVDetails = (id) =>
  apiRequest(`/search/tv/${id}`);

export const getRecommendations = (type, id) =>
  apiRequest(`/search/recommendations/${type}/${id}`);