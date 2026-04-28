import { useState } from "react";
import "./AddMovie.css";
import "../pages/Home.css"

function AddMovie({ addMovieFun }) {
  const [movie, setMovie] = useState({
    title: "",
    image: "",
    rating: "",
    year: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMovie({ ...movie, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!movie.title || !movie.rating) return;
    addMovieFun(movie);
  };

  return (
    <form onSubmit={handleSubmit} className="add-movie-form">
      <div className="add-movie-fields">

        <div className="add-movie-field">
          <label className="add-movie-label">Title</label>
          <input
            name="title"
            value={movie.title}
            onChange={handleChange}
            className="add-movie-input"
          />
        </div>

        <div className="add-movie-field">
          <label className="add-movie-label">
            Rating <span className="add-movie-optional">(0–10)</span>
          </label>
          <input
            name="rating"
            value={movie.rating}
            onChange={handleChange}
            className="add-movie-input"
          />
        </div>

        <div className="add-movie-field">
          <label className="add-movie-label">Year</label>
          <input
            name="year"
            value={movie.year}
            onChange={handleChange}
            className="add-movie-input"
          />
        </div>

        <div className="add-movie-field">
          <label className="add-movie-label">
            Image URL <span className="add-movie-optional">(optional)</span>
          </label>
          <input
            name="image"
            value={movie.image}
            onChange={handleChange}
            className="add-movie-input"
          />
        </div>

      </div>

      <div className="add-movie-field add-movie-field--full">
        <label className="add-movie-label">Description</label>
        <textarea
          name="description"
          value={movie.description}
          onChange={handleChange}
          rows={4}
          className="add-movie-input add-movie-textarea"
        />
      </div>

      <button type="submit" className="add-movie-submit">
        Add Movie
      </button>

    </form>
  );
}

export default AddMovie;