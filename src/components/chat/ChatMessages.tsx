import { Avatar, AvatarFallback, AvatarImage } from "@components/ui/avatar"
import type { User } from "@debflix/schema";
import userProfileImage from "../../assets/tempProfilePhoto.jpg"
import type { ChatPayload } from "./Chat";
import { Button } from "@components/ui/button";
import type React from "react";

interface Props {
    chatWindowRef: React.RefObject<HTMLDivElement | null>,
    messagesToDisplay: ChatPayload[],
    user: User | undefined,
    totalMessages: number,
    socketRef: React.RefObject<WebSocket | null>,
    room: string,
    setLoadMore: React.Dispatch<React.SetStateAction<boolean>>
}

export const ChatMessages = ({chatWindowRef, messagesToDisplay, user, totalMessages, socketRef, room, setLoadMore}: Props) => {

    const capitalize = (str: string) => {
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    };

    const DateFormatter = ({ timestamp }: { timestamp: number }) => {
        return (
            <p>
                {new Date(timestamp).toLocaleString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                })}
            </p>
        );
    };

    const handleLoadMore = () => {
        setLoadMore(true)
        if (socketRef.current) {
            const payload = {
                room: room,
                offset: messagesToDisplay.length,
                type: "broadcastAll"
            }
            socketRef.current.send(JSON.stringify(payload));
        }
    }

    return (
    <div ref={chatWindowRef}  className={"h-3/4 overflow-y-auto flex flex-col-reverse"}>
    {messagesToDisplay.map((msg, index) => (
        <div key={index} className={`flex ${user?._id === msg.user?._id ? "flex-row" : "flex-row-reverse"}`}>
        <div 
        className={`bg-gray-300 my-4 flex relative p-2 rounded-sm w-fit max-w-9/10 ${user?._id === msg.user?._id ? "flex-row ml-1 bg-green-200" : "flex-row-reverse mr-1"}`} key={index}>
            <Avatar className="w-10 h-10 object-cover cursor-pointer rounded-full">
                <AvatarImage src={userProfileImage}></AvatarImage>
                <AvatarFallback>GG</AvatarFallback>
            </Avatar>
            <div className="flex flex-col ml-3 mb-4 min-w-25 max-w-9/10">
            <p className="text-xs">{msg.user?.firstName && capitalize(msg.user.firstName)} {msg.user?.lastName && capitalize(msg.user.lastName)}</p>
            <p className={`text-base font-medium break-words ${user?._id === msg.user?._id ? "flex-row mr-1" : "flex-row-reverse mr-1"}`}>
                {msg.message}</p>

            </div> 
            <div className={`flex absolute bottom-1 text-xs ${user?._id === msg.user?._id ? "right-0 mr-1" : "left-0 ml-1"}`}>
                <DateFormatter timestamp={msg.ts} />
            </div>
        </div>
        </div>
    ))}
        {messagesToDisplay.length < totalMessages && (
        <div className="flex justify-center mt-3">
        <Button onClick={handleLoadMore} className="bg-red-500 hover:bg-red-600 hover:duration-100 cursor-pointer">Load More</Button>
        </div>
    )}
    </div>
)}