const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = "https://api.themoviedb.org/3"

export async function fetchMovies(category) {
  const url = `${BASE_URL}/movie/${category}?api_key=${API_KEY}&language=en-US`
  const res = await fetch(url)
  const data = await res.json()
  return data.results
}

export async function fetchMovieDetails(id) {
  const res = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}`
  )
  const data = await res.json()
  return data
}

export async function searchMovies(query) {
  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
  )
  const data = await res.json()
  return data.results
}
