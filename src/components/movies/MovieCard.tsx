import type { Movie } from "@debflix/types";
import movieImg from "../../assets/spiderman.jpg";
import { MovieInfo } from "./MovieInfo";
import { useAppDispatch } from "@/store/hooks";
import { toggleVideoScreen } from "@/store/videoScreen";


type Props = {
  movie: Movie;
};

export const MovieCard = ({ movie }: Props) => {
  const dispatch = useAppDispatch()

  return (
    <div className={`flex flex-col relative bg-neutral-900 ml-4 rounded-lg text-white gap-1 overflow-hidden select-none left-35 sm:left-0 
                    before:absolute before:-left-full before:w-full before:h-full before:bg-white/30 hover:before:left-full hover:before:duration-500 hover:before:ease-in`}>

        <img src={movieImg} alt="movie" className="w-full h-40 mb-3 object-cover object-center rounded-t-lg aspect-video cursor-pointer"
        onClick={() => dispatch(toggleVideoScreen())}
        />


        <MovieInfo movie={movie} variant="card" />
    </div>
  );
};
