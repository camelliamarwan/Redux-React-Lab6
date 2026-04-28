import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MoviesContext } from "../contexts/MoviesContext";
import AddMovie from "../components/AddMovie";
import "./AddMoviePage.css";

function AddMoviePage() {
  const { addMovie } = useContext(MoviesContext);
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const handleAdd = async (movie) => {
    await addMovie(movie);
    setMessage("Movie added successfully!");
    setTimeout(() => navigate("/"), 1500);
  };

  return (
    <main className="form-page page-enter">
      <div className="form-page-inner">

        <div className="form-page-header">
          <p className="home-label">Collection</p>
          <h1 className="form-page-title">Add New Movie</h1>
          <div className="header-rule" />
        </div>

        {message && (
          <div className="form-success">
            <span>✓</span>
            <p>{message}</p>
          </div>
        )}

        <div className="add-movie-card">
          <div className="add-movie-header">
            <span className="add-movie-header-icon">🎬</span>
            <h3 className="add-movie-header-title">Movie Details</h3>
          </div>
          <AddMovie addMovieFun={handleAdd} />
        </div>

      </div>
    </main>
  );
}

export default AddMoviePage;