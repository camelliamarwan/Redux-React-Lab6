import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { deleteMovie, toggleFavorite } from "../redux/slices/moviesSlices";
import "./MovieCard.css";

function MovieCard({ movie, index }) {
  const dispatch = useDispatch();
  const rating = movie.rating?.toFixed(1);
  const year = movie.year;

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(deleteMovie(movie.id));
  };

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleFavorite(movie.id));
  };

  return (
    <Link
      to={`/movie/${movie.id}`}
      className="movie-card"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="card-poster-wrap">
        <img
          src={
            movie.image ||
            "https://placehold.co/300x450/e8ddd4/8a7968?text=No+Image"
          }
          alt={movie.title}
          className="card-poster"
        />
        <div className="card-rating">
          <span className="rating-star">★</span>
          <span>{rating}</span>
        </div>

        <div className="card-overlay">
          <span className="overlay-cta">View Details</span>
        </div>
      </div>

      <div className="card-info">
        <p className="card-year">{year}</p>
        <h3 className="card-title">{movie.title}</h3>
        <div className="card-actions">
          <button
            className={`card-btn card-btn--fav ${movie.isFavorite ? "card-btn--fav-active" : ""}`}
            onClick={handleFavorite}
            title={movie.isFavorite ? "Remove from favourites" : "Add to favourites"}
          >
            {movie.isFavorite ? "❤️" : "🤍"}
          </button>
          <button className="card-btn card-btn--delete" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
