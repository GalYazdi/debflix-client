import { useEffect, useRef, useState } from "react";
import { MessageCircle} from "lucide-react";
import {useForm, type SubmitHandler} from "react-hook-form"
import { Popover, PopoverContent, PopoverTrigger } from "@components/ui/popover";
import type { User } from "@debflix/schema";
import { UseAuth } from "@/hooks/UseAuth";
import { ChatHeader } from "./ChatHeader";
import { ChatMessages } from "./ChatMessages";
import { ChatFooter } from "./ChatFooter";
import { Badge } from "@components/ui/badge";
import config from "~/public/config.json"

export interface ChatPayload {
    message: string,
    user: User | undefined,
    ts: number,
}

export interface ChatFormFields { 
    room: string,
    message: string,
}

interface WebSocketData {
    type: 'messages' | `count`;
    messages: ChatPayload[];
    message: ChatPayload[];
    totalMessages: number;
}

export const Chat = () => {
    const [room, setRoom] = useState<string>("1"); 
    const [openChat, setOpenChat] = useState<boolean>(false)
    const [messagesToDisplay, setMessagesToDisplay] = useState<ChatPayload[]>([])
    const [totalMessages,setTotalMessages] = useState<number>(0)
    const [loadMore, setLoadMore] = useState<boolean>(false)
    const [unreadedMessages, setUnreadedMessages] = useState<number>(0)

    const socketRef = useRef<WebSocket | null>(null);
    const chatWindowRef = useRef<HTMLDivElement>(null);
    
    const {user} = UseAuth();
    const {register, handleSubmit, reset} = useForm<ChatFormFields>({})

    useEffect(() => {
        if (chatWindowRef.current && messagesToDisplay.length > 0) {

            if (messagesToDisplay[0].user?.personalNumber != user?.personalNumber && chatWindowRef.current.scrollTop < -100 && !loadMore ) {
                chatWindowRef.current.scrollBy({ top: -1 * (chatWindowRef.current.firstElementChild?.clientHeight ?? 0) - 25 });
                return;
            }

            else if (!loadMore){
                chatWindowRef.current.scrollTo({ top: 0, behavior: "smooth" });
            }

            else{
                chatWindowRef.current.scrollBy(0,0)
                setLoadMore(false)
                }
            }
    }, [messagesToDisplay]);


    const handleSocketConnection = async () => {
        setOpenChat((prev) => !prev);
        
        if (openChat) {
            setMessagesToDisplay([]); 
            return;
        }

        if (!socketRef.current) { 
            const ws = new WebSocket(`${config.WS_URL}?roomId=${room}&offset=${messagesToDisplay.length}`);
            socketRef.current = ws;
            handleDisplayMessages();
            return;
        } 
        else{
            const payload = {
                room: room,
                offset: unreadedMessages,
                type: "broadcastAll"
            }
            socketRef.current.send(JSON.stringify(payload))           
        }
    }

    const handleSendMessage: SubmitHandler<ChatFormFields> = (data) => {
        if (data.message === ''){
            return;
        }

        if (socketRef.current) {
            const payload: ChatPayload = {
                message: data.message,
                user: user,
                ts: Date.now()

            }
            socketRef.current.send(JSON.stringify(payload));
            handleDisplayMessages()
            reset()
        }
    }

    const handleDisplayMessages = () => {
        if (socketRef.current){
            socketRef.current.onmessage = (event) => {
            try {
                const data: WebSocketData = JSON.parse(event.data);

                if (data.type === 'count'){ 
                    setTotalMessages(data.totalMessages)
                }
                
                // assume we need broadcast all messages on new socket connection
                else if (data.type === 'messages' && Array.isArray(data.messages)){
                        setMessagesToDisplay((prevMessages) => [...prevMessages, ...data.messages])          
                }
                
                // assume we need display message that sent while chat open
                else {
                    setMessagesToDisplay((prevMessages) => [...data.message, ...prevMessages])
                    setUnreadedMessages((prev) => prev + 1)   
                }

            } catch (error) {
                console.error(error);
                }   
            }
        };       
    }

    return (
            <Popover 
            open={openChat}    
            onOpenChange={
                () => {handleSocketConnection();
                 if(openChat){
                    setUnreadedMessages(0)
                }}}
            >
                <PopoverTrigger asChild>
                <div className="bg-red-500 w-15 h-15 rounded-full flex items-center justify-center cursor-pointer fixed bottom-4 right-5">
                <MessageCircle />
                {unreadedMessages > 0 && !openChat && (
                    <Badge className="h-5 min-w-5 rounded-full px-1 text-sm absolute -top-2 right-0 bg-green-800">
                    {unreadedMessages}
                    </Badge>
                )}
                </div>
                </PopoverTrigger>
                <PopoverContent className="absolute right-4 bottom-15 sm:h-140 sm:w-96 h-135 w-70 bg-neutral-800 p-0 rounded-sm border-none">
                    <ChatHeader 
                    socketRef={socketRef} setMessagesToDisplay={setMessagesToDisplay} handleDisplayMessages={handleDisplayMessages} room={room} setRoom={setRoom} />
                    {messagesToDisplay && (
                        <ChatMessages 
                        chatWindowRef={chatWindowRef} setLoadMore={setLoadMore} messagesToDisplay={messagesToDisplay} user={user} totalMessages={totalMessages} socketRef={socketRef} room={room}/>)}
                    <form onSubmit={handleSubmit(handleSendMessage)}>
                        <ChatFooter register={register} />
                    </form>
                </PopoverContent>
            </Popover>
    );
};