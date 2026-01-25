import type { Movie } from "@debflix/types";

import topMovie from "../../assets/spiderman.jpg";
import { MovieInfo } from "./MovieInfo";

type Props = {
  movie: Movie;
};

export const TopMovie = ({ movie }: Props) => (
  <div className="flex max-w-full h-140 sm:ml-5 sm:mr-5 relative ml-42 -mt-8">
    <div className="sm:top-1/3 top-7/10 absolute flex flex-col ml-4 text-white gap-4">
      <span className="sm:text-4xl text-xl font-bold">Most liked movie</span>
      <MovieInfo movie={movie} variant="top" />
    </div>
    <img src={topMovie} alt="Most liked movie" className="w-full h-full object-cover mt-27 object-center rounded-tr-lg rounded-br-lg pb-3" />
  </div>
);
