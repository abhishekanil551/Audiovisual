import MovieCard from "./MovieCard"

function MovieRow({ title, movies = [] }) {
  return (
    <section style={{ padding: "auto" }}>
      <h3 style={{ color: "white", marginBottom: "0.5rem" }}>
        {title}
      </h3>

      <div
        style={{
          display: "flex",
          gap: "1rem",
          overflowX: "auto",
          paddingBottom: "1rem"
        }}
      >
        {movies.length === 0 && (
          <p style={{ color: "gray" }}>No movies</p>
        )}

        {movies.map(movie => (
          <MovieCard
            key={movie.id}
            id={movie.id}
            title={movie.title}
            poster_path={movie.poster_path}
            backdrop_path={movie.backdrop_path}
            Rating = {movie.vote_average}

          />
        ))}
      </div>
    </section>
  )
}

export default MovieRow
