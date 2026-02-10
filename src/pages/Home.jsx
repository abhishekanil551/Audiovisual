import { useEffect, useState } from "react"
import MovieRow from "../Components/MovieRow"
import { fetchMovies } from "../services/tmdbService"

function Home() {
  console.log("HOME RENDERED")

  const [search, setSearch] = useState("")
  const [trending, setTrending] = useState([])
  const [topRated, setTopRated] = useState([])
  const [action, setAction] = useState([])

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


  const filtered = (movies) =>
    movies.filter(m =>
      m.title?.toLowerCase().includes(search.toLowerCase())
    )

  return (
    <div style={{padding:"3rem",display: "flex", flexDirection: "column"}}>
      <input style={{padding:"0.1rem",margin:"0.5rem",marginLeft: "auto",marginRight:'2rem'}}
        placeholder="Search movies..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <MovieRow title="Trending" movies={filtered(trending)} />
      <MovieRow title="Top Rated" movies={filtered(topRated)} />
      <MovieRow title="Action" movies={filtered(action)} />
    </div>
  )
}

export default Home
