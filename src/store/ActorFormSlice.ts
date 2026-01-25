import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Movie } from "@debflix/types";

type Props = {
  firstName: string;
  lastName: string;
  gender: "male" | "female" | "";
  actorMovies: Movie[];
};

const initialState: Props = {
  firstName: "",
  lastName: "",
  gender: "",
  actorMovies: [],
};

const actorFormSlice = createSlice({
  name: "actorForm",
  initialState,
  reducers: {
    setFirstName: (state, action: PayloadAction<string>) => {
      state.firstName = action.payload;
    },
    setLastName: (state, action: PayloadAction<string>) => {
      state.lastName = action.payload;
    },
    setGender: (state, action: PayloadAction<"male" | "female">) => {
      state.gender = action.payload;
    },
    addMovie: (state, action: PayloadAction<Movie>) => {
      state.actorMovies.push(action.payload);
    },
    deleteMovie: (state, action: PayloadAction<string>) => {
      state.actorMovies = state.actorMovies.filter(
        (movie) => String(movie._id) !== action.payload
      );
    },
    resetForm: () => initialState,
  },
});

export default actorFormSlice.reducer;
export const {
  setFirstName,
  setLastName,
  setGender,
  addMovie,
  deleteMovie,
  resetForm,
} = actorFormSlice.actions;
