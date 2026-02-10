import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import { fetchMovieDetails } from "../services/tmdbService"

const IMAGE_BASE = "https://image.tmdb.org/t/p/w780"

function MovieDetails() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)

  useEffect(() => {
    fetchMovieDetails(id).then(setMovie)
  }, [id])

  if (!movie) {
    return <p style={{ color: "white", padding: "2rem" }}>Loading...</p>
  }

  const imagePath = movie.poster_path
  const imageUrl = `${IMAGE_BASE}${imagePath}`

  return (
    <div style={{ color: "white" }}>
      <div
        style={{
          backgroundImage: `linear-gradient(to top, #111, transparent),
          url(${IMAGE_BASE}${movie.backdrop_path || movie.poster_path})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "15rem 2rem"
        }}
      >
        <h1 style={{ fontSize: "3rem" ,marginTop:"5rem"}}>{movie.title}</h1>
        <p style={{ maxWidth: "700px", marginTop: "1rem" }}>
          {movie.overview}
        </p>

      <div style={{ padding: "1rem" }}>
        <img src={imageUrl} alt="" style={{width:"10%"}}/>
        <p><strong>Release Date:</strong> {movie.release_date}</p>
        <p><strong>Rating:</strong> ⭐ {movie.vote_average} / 10</p>
        <p><strong>Language:</strong> {movie.original_language.toUpperCase()}</p>

        {movie.genres && (
          <div style={{ marginTop: "1rem" }}>
            <strong>Genres:</strong>{" "}
            {movie.genres.map(g => g.name).join(", ")}
          </div>
        )}

        {movie.runtime && (
          <p style={{ marginTop: "0.5rem" }}>
            <strong>Runtime:</strong> {movie.runtime} minutes
          </p>
        )}
      </div>
      </div>
    </div>
  )
}

export default MovieDetails
