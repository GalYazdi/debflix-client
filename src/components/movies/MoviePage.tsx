import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom"
import { fetchMovie } from "@/api/movies";
import { QueryKeys } from "@/utils/queryKeys";

export const MoviePage = () => {
  const {id} = useParams();
  const { error, refetch } = useQuery({
    queryKey: [QueryKeys.movieById, id],
    queryFn: () => fetchMovie(String(id)),
    enabled: false,
  });

  const handleClick = async () => {
      await refetch();
  };

  if (error) {
    return <div>{error.message}</div>;
  }

  return (
    <div>
    <div>${id}</div>
    <button onClick={handleClick}>fetch nothing</button>
    <Link className=" justify-center items-center text-4xl bg-red-500 inline-block mt-100 ml-200 rounded-2xl text-white" to="/">go back</Link>
    </div>
  )
}