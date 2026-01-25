import { Bot } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { Badge } from "@components/ui/badge"
import { Button } from "@components/ui/button"
import { Input } from "@components/ui/input"
import type { ChatFormFields, ChatPayload } from "./Chat"
import config from "~/public/config.json"

interface Props {
    socketRef: React.RefObject<WebSocket | null>,
    setMessagesToDisplay: React.Dispatch<React.SetStateAction<ChatPayload[]>>;
    handleDisplayMessages: () => void,
    room: string,
    setRoom: React.Dispatch<React.SetStateAction<string>>,
}

export const ChatHeader = ({socketRef, setMessagesToDisplay, handleDisplayMessages, room, setRoom}: Props) => {
    const [changeRoom, setChangeRoom] = useState<boolean>(false);

    const { register, handleSubmit, reset } = useForm<ChatFormFields>();

    const handleSaveRoom = async (data: ChatFormFields) => {
        socketRef.current?.close();
        socketRef.current = new WebSocket(`${config.WS_URL}?roomId=${data.room}&offset=${"0"}`);
        setRoom(data.room);
        setChangeRoom(false);
        setMessagesToDisplay([])
        handleDisplayMessages();
        reset()
    };

    return (
        <div className="flex flex-row bg-zinc-600 sm:w-95.5 w-69 rounded-t-sm"> 
        <div
            className="bg-red-500 h-20 w-10 rounded-l-sm cursor-pointer"
            onClick={() => setChangeRoom((prev) => !prev)}
        >      
        </div>
        <div className="w-full h-20 flex items-center">
        {changeRoom ? (
            <form onSubmit={handleSubmit(handleSaveRoom)}>
            <div className="ml-4 flex flex-row gap-3 items-center justify-center">
                <div className="flex flex-col items-center">
                    <p className="text-white">Join Room</p>
                    <Input
                    {...register("room")}
                    name="room"
                    className="text-white focus:outline-none"
                    />
                </div>
                <Button
                    type="button"
                    onClick={handleSubmit(handleSaveRoom)}
                    className="bg-black hover:bg-neutral-900 cursor-pointer hover:duration-100 text-white font-bold py-2 px-4 rounded mt-5.5"
                >
                Join
                </Button>
                </div>
            </form>
        ) : (
            <div className="flex flex-row items-center">
                <Bot className="text-gray-300 w-13 h-13" />
                <div className="flex flex-row gap-2">
                <p className="text-gray-200 font-bold sm:ml-10 sm:text-2xl text-xl ml-5">
                Room 
                </p>
                <Badge className="text-gray-200 font-bold text-xl" variant="destructive" >{room}</Badge>
                </div>
            </div>
        )}
        </div>
    </div>
    )
}