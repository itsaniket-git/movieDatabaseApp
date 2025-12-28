export const API_KEY = 'YOUR_API_KEY'
export const BASE_URL = 'https://api.themoviedb.org/3'
export const IMAGE_URL = 'https://image.tmdb.org/t/p/w500'

export const popularMoviesUrl = page =>
  `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`

export const topRatedMoviesUrl = page =>
  `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`

export const upcomingMoviesUrl = page =>
  `${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=en-US&page=${page}`

export const movieDetailsUrl = id =>
  `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`

export const movieCreditsUrl = id =>
  `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}&language=en-US`

export const searchMoviesUrl = (query, page) =>
  `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=${page}`

// ✅ ADD THIS FUNCTION (IMPORTANT)
export const fetchMovies = async url => {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error('Failed to fetch movies')
  }
  return response.json()
}
