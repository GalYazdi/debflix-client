import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Plus } from "lucide-react";
import { Button } from "@components/ui/button";
import { useAppDispatch } from "@/store/hooks";
import { toggleModal } from "@/store/modalSlice";

export const ActorButtons = () => {
  const dispatch = useAppDispatch();

  return (
    <div className="flex mt-25 justify-between mb-6 ">
      <Link to={"/"} className="flex items-center bg-red-500 text-white border-none rounded-md px-4 py-2 font-bold cursor-pointer ml-45 sm:ml-4 hover:bg-red-700 hover:duration-700"
        >
        <ArrowLeft />
      </Link>
      <Button
        className="bg-red-500 text-white font-bold cursor-pointer hover:bg-red-700 hover:duration-700 mr-4 "
        onClick={() => dispatch(toggleModal())}
      >
        <Plus />
        Add New Actor
      </Button>
    </div>
  );
};
