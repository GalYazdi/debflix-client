import { Heart } from "lucide-react";
import type { Movie } from "@debflix/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateLikes } from "@/api/movies";
import { QueryKeys } from "@/utils/queryKeys";
import { UseLikes } from "@/hooks/UseLikes";

interface PaginatedData {
  pageParams: number[];
  pages: Movie[][];
}

type Props = {
  movie: Movie;
  variant?: "card" | "top";
};

export const MovieInfo = ({
  movie: { title, rating, categories, year, director, likes, _id },
  variant,
}: Props) => { 
  const movieId = String(_id)
  const queryClient = useQueryClient();
  const {refetch, likedMovies} = UseLikes();

  const isLiked = likedMovies?.includes(movieId)

  const {mutateAsync: handleLike} = useMutation({
    mutationFn: updateLikes,
    onSuccess: () => {
      queryClient.setQueriesData({queryKey: [QueryKeys.movies]}, (oldData: PaginatedData) => {
        const newData = oldData.pages.flat().map((movie: Movie) => {
          return movie._id === _id ? 
          {...movie, likes: isLiked ? movie.likes - 1 : movie.likes + 1} : movie
        })
        return {...oldData, pages: newData}
      })
      queryClient.invalidateQueries({queryKey: [QueryKeys.likedMovies]});
    }
  })

  const handleLikeClick = () => {
    refetch();
    handleLike({movieId});
  };

  return (
  <div>
    <div
      className={variant === "top" ? "mb-2" : "mb-1"}
    >
      <span
        className={
          variant === "top" ? "text-3xl font-medium ml-2 " : "text-base font-semibold ml-2"
        }
      >
        {title}
      </span>
      <span
        className={
          variant === "top" ? "ml-2 text-md" : "ml-2 text-xs"
        }
      >
        {rating}/10
      </span>
    </div>
    <div>
      <div
        className={
          variant === "top" ? "ml-2 text-lg" : "ml-2 text-xs"
        }
      >
        <div className="flex gap-2">
          {categories.map((category, index) => (
            <div className="flex items-center gap-2" key={`${category}-${index}`}>
              {" "}
              {category}{" "}
              {index < categories.length - 1 && (
                <span
                  className={variant === "top" ? "text-gray-400 text-md inline-block" : "text-gray-400 text-sm inline-block"}
                >
                  •
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
      <p
        className={
          variant === "top" ? "ml-2 text-lg" : "ml-2 text-xs mt-1"
        }
      >
        {year} By {director}
      </p>
      <div
        className={
          variant === "top" ? "ml-2 text-lg relative mt-2" : "ml-2 text-lg relative my-2"
        }
      >

        <Heart className="cursor-pointer" onClick={handleLikeClick} color="red" fill={`${isLiked ? "red" : ""}`} />
        <span
          className={
            variant === "top" ? "absolute left-7 top-0 text-lg": "absolute left-7 top-1 text-sm"
          }
        >
          {likes}
        </span>
      </div>
    </div>
  </div>
  );
};
