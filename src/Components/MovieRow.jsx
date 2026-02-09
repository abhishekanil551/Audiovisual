import MovieCard from "./MovieCard"

function MovieRow({ title }) {
  return (
    <section className="movie-row">
      <h3>{title}</h3>
      <div className="movie-row-list">
        <MovieCard title="Movie 1" />
        <MovieCard title="Movie 2" />
        <MovieCard title="Movie 3" />
        <MovieCard title="Movie 4" />
      </div>
    </section>
  )
}

export default MovieRow
