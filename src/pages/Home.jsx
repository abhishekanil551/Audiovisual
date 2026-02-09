import MovieRow from "../Components/MovieRow"

function Home() {
  return (
    <div>
      <MovieRow title="Trending Now" />
      <MovieRow title="Top Rated" />
      <MovieRow title="Action Movies" />
    </div>
  )
}

export default Home
