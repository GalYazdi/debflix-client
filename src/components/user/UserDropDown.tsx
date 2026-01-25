import { useNavigate } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Avatar, AvatarFallback, AvatarImage } from "@components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@components/ui/dropdown-menu"
import { signOut } from "@/api/auth";
import { QueryKeys } from "@/utils/queryKeys";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleModal } from "@/store/modalSlice";
import { useEffect } from "react";
import { UseAuth } from "@/hooks/UseAuth";
import { setProfileImage } from "@/store/userImageSlice";
import config from "~/public/config.json"


export const UserDropDown = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const dispatch = useAppDispatch()
    const {user} = UseAuth()
    const {userProfileImage} = useAppSelector((state) => state.userImage)

    // useEffect(() => {
    //     if (user){
    //         dispatch(setProfileImage(`${config.S3_USERS_URL}/${user?._id}.png?t=${Date.now()}`))
    //     }
    // },[user, dispatch])

    const {mutateAsync: logOutUser} = useMutation({
        mutationFn: signOut,
        onSuccess: () => {
            queryClient.setQueryData([QueryKeys.auth], null);
            navigate("/login", { replace: true })
            
        }
    })

    const handleLogOut = async () => {
        await logOutUser();
    }
    
    return (
        <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
            <Avatar className="w-7 h-7 rounded-sm object-cover cursor-pointer ">
                <AvatarImage src={userProfileImage}></AvatarImage>
                <AvatarFallback>GG</AvatarFallback>
            </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="mr-6 bg-neutral-300 ">
                <DropdownMenuGroup>
                    <DropdownMenuItem onClick={() => dispatch(toggleModal())} className="cursor-pointer">
                        Edit Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer" onClick={handleLogOut}>
                        Log Out
                    </DropdownMenuItem>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};