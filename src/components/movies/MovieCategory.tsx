import { useCallback, useEffect, useState } from "react";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

import { MovieCard } from "./MovieCard";
import { QueryKeys } from "@/utils/queryKeys";
import { fetchByCategory, fetchNumOfMovies } from "@/api/movies";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@components/ui/carousel";
import type { EmblaCarouselType } from 'embla-carousel';

type Props = {
  categoryID: string;
  categoryName: string;
};

export const MovieCategory = ({
  categoryID,
  categoryName,
}: Props) => {
  const [api, setApi] = useState<EmblaCarouselType | undefined>(undefined)
  const PAGE_SIZE = "8";

  const {
    data,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
    isLoading,
  } = useInfiniteQuery({
    queryKey: [QueryKeys.movies, categoryID, PAGE_SIZE],
    queryFn: fetchByCategory,
    getNextPageParam: (lastPage, _allPages, lastPageParam) =>
      lastPage.length === 0 ? undefined : lastPageParam + 1,
    initialPageParam: 0,
  });

  const {data: numOfMovies, isLoading: loadingMovies} = useQuery({
    queryKey: [QueryKeys.numOfMovies, categoryName],
    queryFn: () => fetchNumOfMovies(categoryName),
  })

  const handleSelect = useCallback((embla: EmblaCarouselType) => {
    if (!data) return
    const inView = embla.slidesInView()
    const lastInView = Math.max(...inView);
    if (hasNextPage && !isFetchingNextPage && lastInView - 2 >= data.pages.length - 1 * Number(PAGE_SIZE) ){
      fetchNextPage()
    }
  },[fetchNextPage, hasNextPage, isFetchingNextPage, data])

  useEffect(() => { 
    if (!api) return;
    handleSelect(api)
    api.on("select", handleSelect);
    return () => {
      api.off("select", handleSelect);
    }
  },[api, handleSelect])
  
  if (loadingMovies || isLoading) {
    return <div>Loading...</div>
  }

  return (
    <div key={categoryID} >
      <p className={"mt-8 mb-9 ml-45 sm:ml-9 text-white lg:text-lg font-bold sm:text-sm"}>
        {categoryName} ({numOfMovies})
      </p>
      <div>
        <Carousel  
          setApi={setApi}
          opts={{ align: "start", dragFree: true, inViewThreshold: 0.6, slidesToScroll: 3, skipSnaps: true }} 
          className="w-[92%] ml-4 sm:ml-16"          
        >
          <CarouselContent>
            {Array.from({length: numOfMovies}, (_, i) => (
              <CarouselItem key={i} className="sm:basis-1/3 lg:basis-1/5">
                {data?.pages.flat()[i] &&
                <MovieCard movie={
                  i < data.pages.flat().length ?
                  data?.pages.flat()[i] : null} />}
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious
            className="cursor-pointer ml-40 sm:ml-0"
          />
          <CarouselNext 
            className="cursor-pointer"
          />
        </Carousel>
      </div>
    </div>
  );
};