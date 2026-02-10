import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";

function MovieCard({ id, title, poster_path, backdrop_path, Rating }) {
  const imagePath = poster_path || backdrop_path;
  const imageUrl = imagePath
    ? `https://image.tmdb.org/t/p/w500${imagePath}`
    : "https://via.placeholder.com/300x170?text=No+Image";

  const navigate = useNavigate();
  const timerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    timerRef.current = setTimeout(() => {
      navigate(`/movie/${id}`);
    }, 3000); 
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => navigate(`/movie/${id}`)}
      style={{
        minWidth: "200px",
        background: "#222",
        padding: "0.5rem",
        borderRadius: "6px",
        color: "white",
        cursor: "pointer",
        position: "relative",
        // IMPORTANT: No overflow hidden here so image can burst out
        zIndex: isHovered ? 100 : 1,
        transition: "all 0.3s ease",
        // Shaking effect right before the break
        animation: isHovered ? "cardShake 0.2s infinite 2.5s" : "none"
      }}
    >
      <div style={{ 
        position: "relative", 
        borderRadius: "4px",
        // This container holds the image
        height: "280px" 
      }}>
        <img
          src={imageUrl}
          alt={title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            borderRadius: "4px",
            // Image fills the "bowl" (card) over 3 seconds
            transition: "transform 3s linear, filter 3s linear", 
            transform: isHovered ? "scale(1.6)" : "scale(1)",
            filter: isHovered ? "brightness(1.2)" : "brightness(1)",
            zIndex: 10
          }}
        />
      </div>
      
      {/* Text fades out as image fills the card */}
      <div style={{ 
        opacity: isHovered ? 0 : 1, 
        transition: "opacity 1s ease",
        marginTop: "0.5rem" 
      }}>
        <p style={{ fontSize: "14px" }}>{title}</p>
        <p style={{ padding: "0.5rem 0" }}>⭐ {Rating} / 10</p>
      </div>

      {/* Visual Shatter Overlay: Appears only at the very end */}
      {isHovered && (
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          border: "2px solid white",
          pointerEvents: "none",
          animation: "shatterEffect 0.2s step-end 2.9s forwards",
          opacity: 0,
          zIndex: 20
        }} />
      )}

      <style>{`
        @keyframes cardShake {
          0% { transform: rotate(0deg); }
          25% { transform: rotate(1deg); }
          75% { transform: rotate(-1deg); }
          100% { transform: rotate(0deg); }
        }

        @keyframes shatterEffect {
          from { opacity: 0; }
          to { 
            opacity: 1;
            clip-path: polygon(0% 15%, 15% 15%, 15% 0%, 85% 0%, 85% 15%, 100% 15%, 100% 85%, 85% 85%, 85% 100%, 15% 100%, 15% 85%, 0% 85%);
            background: rgba(255,255,255,0.2);
          }
        }
      `}</style>
    </div>
  );
}

export default MovieCard;
