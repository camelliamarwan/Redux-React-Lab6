import { createContext, useState, useEffect } from "react";
import axios from "axios";

// eslint-disable-next-line react-refresh/only-export-components
export const MoviesContext = createContext();

function MoviesProvider({ children }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/movies")
      .then((res) => setMovies(res.data));
  }, []);

  const addMovie = async (movie) => {
    const res = await axios.post("http://localhost:3000/movies", {
      title: movie.title,
      image: movie.image,
      rating: Number(movie.rating),
      year: movie.year,
      description: movie.description,
    });
    setMovies((prev) => [...prev, res.data]);
  };



  const deleteMovie = async (id) => {
    await axios.delete(`http://localhost:3000/movies/${id}`);
    setMovies((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <MoviesContext.Provider value={{ movies, addMovie, deleteMovie }}>
      {children}
    </MoviesContext.Provider>
  );
}

export default MoviesProvider;