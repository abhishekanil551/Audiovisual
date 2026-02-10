import { useFavorites } from "../context/FavoritesContext"
import MovieCard from "../Components/MovieCard"

function Favorites() {
  const { favorites } = useFavorites()

  if (favorites.length === 0) {
    return (
      <div style={{ padding: "2rem", color: "white" }}>
        <h2>No favorites yet</h2>
        <p>Add movies to your favorites to see them here.</p>
      </div>
    )
  }

  return (
    <div style={{ padding: "2rem", color: "white" }}>
      <h2>Your Favorites</h2>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        {favorites.map(movie => (
          <MovieCard
            key={movie.id}
            id={movie.id}
            title={movie.title}
            poster_path={movie.poster_path}
          />
        ))}
      </div>
    </div>
  )
}

export default Favorites
