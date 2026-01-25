import { Search, Users } from "lucide-react";
import React, {useState, type KeyboardEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCategory } from "../hooks/UseCategory";
import { Button } from "./ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Film } from "lucide-react";
import { UserDropDown } from "./user/UserDropDown";
import { UseLikes } from "@/hooks/UseLikes";

type Props = {
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  categories: string[];
  isLoading: boolean;
};

export const Navbar = ({ searchQuery, setSearchQuery, categories, isLoading }: Props) => {
  const [displaySearchField, setDisplaySearchField] = useState(false);
  const navigate = useNavigate();
  const { getCategoryMap } = useCategory();
  const {numOfLikedMovies} = UseLikes();

  const handleSearch = (event: KeyboardEvent) => {
    if (event.key === 'Enter' && searchQuery !== ""){
    navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
    window.scrollTo(0,0);
    }
  };

  const handleScroll = (category: string) => {
      const ref = getCategoryMap(category);
      if (ref) {
        ref.scrollIntoView({ behavior: "smooth", block: "center" });    
    }
  }

  if (isLoading) {
    return <div>Loading...</div>; 
  }

  return (
    <div className="bg-neutral-900 sm:h-17 flex sm:flex-row sm:items-center sm:justify-between fixed sm:w-full z-10 top-0 flex-col items-start w-30 sm:z-20 h-full">
      <div className="w-auto font-extrabold pl-4 mt-6 sm:mt-0 ">
        <span className="text-red-500 sm:text-4xl text-xl">DEBFLIX</span>
      </div>
      <div className="flex-1 flex flex-col sm:flex-row items-start  mt-6 sm:mt-2 gap-6 sm:gap-0">
        {categories?.map((category) => (
          <Button key={category} className="cursor-pointer lg:text-lg md:text-md sm:text-xs no-underline hover:font-bold hover:duration-100 lg:w-30 md:w-25  "
          onClick={() => {handleScroll(category);}}>
            {category}
          </Button>
        ))}
      </div>
      <div >
        <Popover>
          <PopoverTrigger asChild>
            <Button className="cursor-pointer" variant="default">
            <Film />

            </Button>
          </PopoverTrigger>
          <PopoverContent>
            Liked {numOfLikedMovies} movies
          </PopoverContent>
        </Popover>
          
      </div>
      <div className="flex w-auto justify-end items-center sm:mr-10 sm:gap-2 sm:mb-0 gap-8 mb-5">
        <div className="flex justify-center items-center">
          {displaySearchField ? (
            <div className="relative flex items-center">
              <input
                className="w-40 border-transparent border-1 rounded-lg text-sm text-white placeholder-gray-300 focus:outline-none sm:block hidden"
                placeholder="Search a movie..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearch}

              />
              <Button
                className="cursor-pointer absolute right-0 text-lg sm:block hidden "
                onClick={() => {setDisplaySearchField(false);}}
                type="button"
              >
                <Search color="grey"/>
              </Button>
            </div>
          ) : (
            <Button
              className="cursor-pointer sm:block hidden "
              onClick={() => setDisplaySearchField(true)}
              type="button"
            >
              <span >
                <Search color="white" />
              </span>
            </Button>
          )}
        </div>
        <Link to={"/actors?page=0"} className="bg-transparent border-none cursor-pointer">
          <span >
            <Users color="white" />
          </span>
        </Link>
        <UserDropDown />
      </div>
    </div>
  );
};