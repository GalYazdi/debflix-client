import {  Users } from "lucide-react";
import { Link } from "react-router-dom";

import { UserDropDown } from "@components/user/UserDropDown";


export const ActorsNavbar = () => {

  return (
    <div className="bg-neutral-900 sm:h-17 flex sm:flex-row sm:items-center sm:justify-between fixed sm:w-full z-10 top-0 flex-col items-start w-40 h-full sm:z-20">
      <div className="w-auto font-extrabold pl-4 mt-6 sm:mt-0">
        <Link to={"/"} className="text-red-500 sm:text-4xl text-3xl">DEBFLIX</Link>
      </div>
      <div className="flex-1 flex flex-col sm:flex-row items-start pl-2 mt-10 sm:mt-2 gap-10 sm:gap-4">
        
          <Link to="/" className="bg-transparent border-none cursor-pointer text-white lg:text-lg md:ml-2 md:text-md sm:text-xs  no-underline hover:font-bold hover:duration-100"
          >
            Home
          </Link>
        
      </div>
      <div className="flex gap-20 pl-4 sm:mr-6 sm:gap-3 mb-2 sm:mb-0">
        <Link to={"/actors?page=0"} className="cursor-pointer">
            <Users color="white"/>
        </Link>
        <UserDropDown />      
      </div>
    </div>
  );
};

