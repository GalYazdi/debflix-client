import { fetchUser } from "@/api/users"
import { QueryKeys } from "@/utils/queryKeys";
import type { User } from "@debflix/schema";
import { useQuery } from "@tanstack/react-query"

export const UseAuth = () => {
    const {data: user, isLoading, refetch: refetchUser} = useQuery<User>({
        queryKey: [QueryKeys.auth],
        queryFn: fetchUser,
    });

    const isAuthenticated =!!user;

    return {user, isLoading, isAuthenticated, refetchUser}
}