import { useEffect, useState } from "react"
import MovieRow from "../Components/MovieRow"
import { fetchMovies , searchMovies} from "../services/tmdbService"


function Home() {
  console.log("HOME RENDERED")

  const [search, setSearch] = useState("")
  const [trending, setTrending] = useState([])
  const [topRated, setTopRated] = useState([])
  const [action, setAction] = useState([])
  const [searchResults, setSearchResults] = useState([])

  useEffect(() => {
   async function loadMovies() {
    const trendingData = await fetchMovies("popular")
    const topRatedData = await fetchMovies("top_rated")
    const actionData = await fetchMovies("now_playing")
    
    console.log("FIRST MOVIE OBJECT:", trendingData[0])

    setTrending(trendingData || [])
    setTopRated(topRatedData || [])
    setAction(actionData || [])
  }

    loadMovies()
  }, [])

  // Search movies from entire TMDB database
  useEffect(() => {
    if (!search) {
      setSearchResults([])
      return
    }

    const delayDebounce = setTimeout(() => {
      searchMovies(search).then(setSearchResults)
    }, 500) // wait 500ms before API call

    return () => clearTimeout(delayDebounce)
  }, [search])

    return (
    <div
      style={{
        padding: "3rem",
        display: "flex",
        flexDirection: "column"
      }}
    >
      <input
        style={{
          padding: "0.5rem",
          margin: "0.5rem",
          marginLeft: "auto",
          marginRight: "2rem",
          width: "250px"
        }}
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {search ? (
        <MovieRow title="Search Results" movies={searchResults} />
      ) : (
        <>
          <MovieRow title="Trending" movies={trending} />
          <MovieRow title="Top Rated" movies={topRated} />
          <MovieRow title="Now Playing" movies={action} />
        </>
      )}
    </div>
  )

}

export default Home
