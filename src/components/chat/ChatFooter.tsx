import { SendHorizonal } from "lucide-react";
import type { UseFormRegister } from "react-hook-form";
import { Button } from "@components/ui/button";
import { Input } from "@components/ui/input";
import type { ChatFormFields } from "./Chat";

interface Props {
    register: UseFormRegister<ChatFormFields>,
}

export const ChatFooter = ({register}: Props) => {
    
    return (
        <div className="bg-zinc-600 absolute bottom-0 w-95.5 rounded-b-sm h-13 flex items-center gap-3">
        <Input
        {...register("message")}
        name="message"
        className="text-black focus:outline-none w-4/5 ml-2 bg-gray-100 rounded-r-none"
        placeholder="Enter your message..."
        />
        <Button className="bg-gray-100 w-10 absolute right-7 rounded-l-none cursor-pointer border border-l-gray-500 hover:bg-gray-300 hover:duration-100">
        <SendHorizonal className="text-gray-500"/>    
        </Button>         
    </div>
    )
}