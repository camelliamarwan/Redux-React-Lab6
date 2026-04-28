import { configureStore } from "@reduxjs/toolkit";
import moviesReducer from "./slices/moviesSlices";

const store = configureStore({
  reducer: {
    movies: moviesReducer,
  },
});

export default store;