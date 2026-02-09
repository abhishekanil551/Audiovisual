function MovieCard({ title, poster_path, backdrop_path }) {
  const imagePath = poster_path || backdrop_path

  const imageUrl = imagePath
    ? `https://image.tmdb.org/t/p/w500${imagePath}`
    : "https://via.placeholder.com/300x170?text=No+Image"

  return (
    <div
      style={{
        minWidth: "200px",
        background: "#222",
        padding: "0.5rem",
        borderRadius: "6px",
        color: "white"
      }}
    >
      <img
        src={imageUrl}
        alt={title}
        style={{
          width: "100%",
          height: "280px",
          objectFit: "cover"
        }}
      />
      <p style={{ marginTop: "0.5rem", fontSize: "14px" }}>
        {title}
      </p>
    </div>
  )
}

export default MovieCard


