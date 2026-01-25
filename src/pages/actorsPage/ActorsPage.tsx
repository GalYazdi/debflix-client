import { useQuery } from "@tanstack/react-query";
import type { Actor } from "@debflix/types";
import { useSearchParams } from "react-router-dom";

import { ActorForm } from "../../components/actors/ActorForm";
import { ActorsNavbar } from "../../components/actors/ActorsNavBar";
import { useAppSelector } from "@/store/hooks";
import { fetchActors, fetchNumOfPages } from "../../api/actors";
import { ActorsList } from "../../components/actors/ActorsList";
import { QueryKeys } from "../../utils/queryKeys";
import { ActorButtons } from "../../components/actors/ActorButtons";

export const ActorsPage = () => {
  const modalState = useAppSelector((state) => state.modal.modalOpen);
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 0

  const {
    data: actors, isLoading, isError
  } = useQuery<Actor[]>({
    queryKey: [QueryKeys.actors, page],
    queryFn: () => fetchActors(page)
  })

  const {data: numOfPages, refetch} = useQuery({
    queryKey: [QueryKeys.actors],
    queryFn: fetchNumOfPages
  })
  
  const handleNextPage = () => {
    setSearchParams({page: String(page + 1)});
  };

  const prevPage = () => {
    setSearchParams({page: String(Math.max(page-1, 0))});
  };

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading actors</div>;


  return (
    <>
      <ActorsNavbar />
      <ActorButtons />
      <ActorsList actors={actors ?? []} />
      <div className="flex justify-center gap-8">
          <button className="bg-transparent text-white border-none cursor-pointer transition-opacity duration-300 hover:bg-gray-500 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={page === 0} onClick={prevPage}>Previous</button>
          <button className="bg-transparent text-white border-none cursor-pointer transition-opacity duration-300 hover:bg-gray-500 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={page+1 === numOfPages} onClick={() => {refetch(); handleNextPage();}}>Next</button>
      </div>
      {modalState && <ActorForm />}
    </>
  );
};
