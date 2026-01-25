import type { Actor } from "@debflix/types";
import { Venus, Mars, Cake } from "lucide-react";
import actorImage from "../../assets/tempProfilePhoto.jpg";
import { Card, CardContent, CardFooter } from "@components/ui/card";

type Props = {
  actor: Actor;
};

export const ActorCard = ({
  actor: { firstName, lastName, birthDate, gender, movies },
}: Props) => {
  const date = new Date(birthDate).toLocaleDateString("he-IL", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  
  const age = new Date().getFullYear() - new Date(birthDate).getFullYear();
  return (
    <div className="flex relative flex-col text-white overflow-hidden h-120">
      <img src={actorImage} alt="actor" className="h-38 rounded-t-lg object-cover object-center absolute w-full " />
      <Card className="bg-neutral-900 border-none h-3/5 mt-25 rounded-b-lg">
        <CardContent className="text-white mt-10">
          <span className="text-sm font-medium ">
            {firstName} {lastName}
          </span>
          <div className="flex relative mt-1 mb-1">
            {gender === "male" ? (
              <Mars size={14} />
            ) : (
              <Venus size={14} />
            )}
            <span className="text-sm absolute left-4 top-[-4px]"> {gender} </span>
          </div>
          <div className="flex gap-1">
            <Cake size={14} />
            <span className="text-sm">
              {date} ({age})
            </span>
          </div>
        </CardContent>
        <CardFooter className="text-white mb-20 ">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium">Movies:</span>
            <div className="flex flex-wrap gap-2">
              {movies?.map((movie, index) => (
              <div className="text-sm flex items-center justify-center gap-2 overflow-y-auto" key={`${movie}-${index}`}>
                {movie.title}
                {movies && index < movies.length - 1 && (
                  <span className="text-lg text-gray-500">•</span>
                )}
              </div>
            ))}
          </div>
        </div>      
        </CardFooter>          
      </Card>
    </div>
  );
};
