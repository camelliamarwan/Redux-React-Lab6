import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovies, toggleFavorite } from "../redux/slices/moviesSlices";
import "./FavoritesPage.css";

function FavoritesPage() {
  const dispatch = useDispatch();
  const { movies, isLoading } = useSelector((state) => state.movies);

  useEffect(() => {
    if (movies.length === 0) {
      dispatch(fetchMovies());
    }
  }, [dispatch, movies.length]);

  const favMovies = movies.filter((m) => m.isFavorite);

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p className="loading-text">Loading favourites…</p>
      </div>
    );
  }

  return (
    <main className="home page-enter">
     
      <div className="home-header">
        <p className="home-label">❤️ Your Collection</p>
        <h1 className="home-title">Favourites</h1>
        <p className="home-subtitle">
          {favMovies.length === 0
            ? ""
            : `${favMovies.length} film${favMovies.length > 1 ? "s" : ""} in your collection`}
        </p>
        <div className="header-rule" />
      </div>

      {favMovies.length === 0 ? (
        <div className="fav-empty">
          <div className="fav-empty-icon">🎬</div>
          <p className="fav-empty-text">Your favourites list is empty.</p>
        </div>
      ) : (
        <div className="fav-grid">
          {favMovies.map((movie) => (
            <div
              key={movie.id}
              className="fav-card page-enter"
            >
              <div className="fav-card-poster-wrap">
                <img
                  src={
                    movie.image ||
                    "https://placehold.co/300x450/e8ddd4/8a7968?text=No+Image"
                  }
                  alt={movie.title}
                  className="fav-card-poster"
                />
                <div className="fav-card-rating">
                  <span>★</span> {movie.rating?.toFixed(1)}
                </div>
              </div>

              <div className="fav-card-info">
                <p className="fav-card-year">{movie.year}</p>
                <h3 className="fav-card-title">{movie.title}</h3>

                <button
                  className="fav-remove-btn"
                  onClick={() => dispatch(toggleFavorite(movie.id))}
                >
                  ❌ Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default FavoritesPage;
