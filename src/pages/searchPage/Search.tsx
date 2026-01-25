import type { Movie } from "@debflix/types";
import { Link, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";

import { MovieCard } from "@components/movies/MovieCard";
import { ActorsNavbar } from "@components/actors/ActorsNavBar"; 
import { QueryKeys } from "@/utils/queryKeys";
import { fetchSearchedMovie } from "@/api/movies";

export const Search = () => {
  const [params] = useSearchParams();
  const query = params.get("query") ?? "";

  const {
    data: movies,
    isLoading,
    isError,
    error,
  } = useQuery<Movie[]>({
    queryKey: [QueryKeys.movies],
    queryFn: () => fetchSearchedMovie(query),
  });

 

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>{error.message}</div>;
  }

  return (
    <>
    <ActorsNavbar />
    <div className="mt-20 p-4">
      <Link to={"/"} className="flex sm:ml-4 ml-44 bg-red-500 text-white rounded-md p-2 gap-1 cursor-pointer w-15 justify-center mb-5 hover:bg-red-600 hover:duration-300 "
      >
        <ArrowLeft />
      </Link>
      <div className="text-white font-bold text-xl ">
        {(movies && movies.length > 0) ?
         (<span className="sm:ml-4 ml-45">Results for: {query}</span>) 
         : <span className="sm:ml-4 ">No results found for: {query}</span>
         }
      </div>
      <div className="grid lg:grid-cols-5 grid-cols-3 sm:mt-7 gap-5 mt-4 ">
        {movies?.map((movie) => (
          <MovieCard key={String(movie._id)} movie={movie} />
        ))}
      </div>
    </div>
    </>
  );
};
