import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Details from "./pages/Details";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import AddMoviePage from "./pages/AddMoviePage";
import MoviesProvider from "./contexts/MoviesContext";
import FavoritesPage from "./pages/FavoritesPage";
import { Provider } from "react-redux";
import store from "./redux/store";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <MoviesProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movie/:id" element={<Details />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/add" element={<AddMoviePage />} />
            <Route path="/favorites" element={<FavoritesPage/>} />
          </Routes>
        </MoviesProvider>
      </BrowserRouter>
    </Provider>
  );
}

export default App;