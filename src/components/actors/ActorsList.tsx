import type { Actor } from "@debflix/types";
import { ActorCard } from "./ActorCard";

type Props = {
  actors: Actor[];
};

export const ActorsList = ({ actors }: Props) => (
  <div className="pl-3 relative sm:w-full sm:left-0 left-40">
    <p className="text-white font-bold mb-3 text-xl">Actors</p>
    <div className="grid gap-4 lg:grid-cols-5 md:grid-cols-3 sm: grid-cols-1 pr-5">
      {actors.map((actor) => (
        <ActorCard key={String(actor._id)} actor={actor} />
      ))}
    </div>
  </div>
);
