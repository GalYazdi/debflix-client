import { fetchUserLikes } from "@/api/users"
import { QueryKeys } from "@/utils/queryKeys"
import { useQuery } from "@tanstack/react-query"

export const UseLikes = () => {
    const {data, refetch} = useQuery({
        queryKey: [QueryKeys.likedMovies],
        queryFn: fetchUserLikes
    })

    const likedMovies = data?.likedMovies;
    const numOfLikedMovies = likedMovies?.length;

    return {likedMovies, numOfLikedMovies, refetch}
}