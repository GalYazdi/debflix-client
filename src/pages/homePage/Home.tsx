import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Movie } from "@debflix/types";

import { Navbar } from "../../components/Navbar";
import { TopMovie } from "../../components/movies/TopMovie";
import { fetchTopMovie } from "../../api/movies";
import { MoviesList } from "../../components/movies/MoviesList";
import { QueryKeys } from "../../utils/queryKeys";
import { fetchCategories } from "@/api/categories";
import { Chat } from "@components/chat/Chat";
import { useAppSelector } from "@/store/hooks";
import { UserSettings } from "@components/user/UserSettings";
import { VideoStreaming } from "@components/video/VideoStreaming";


export const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const modalState = useAppSelector((state) => state.modal.modalOpen)
  const {displayVideo} = useAppSelector((state) => state.videoScreen)

  const {
    data: categories,
    isLoading: loadingCategories,
    error: categoriesError,
  } = useQuery<string[]>({
    queryKey: [QueryKeys.categories],
    queryFn: fetchCategories,
  });

  const {data: topLikedMovie, isLoading: loadingTopMovie, error: topMovieError} = useQuery<Movie>({
    queryKey: [QueryKeys.topLikedMovie],
    queryFn: fetchTopMovie,
  });

  if (!Array.isArray(categories)) {
    return <div>Invalid data</div>
  }

  if (loadingTopMovie || loadingCategories) {
    return <div>loading...</div>;
  }

  if (categoriesError || topMovieError) {
    return <div>Error: {topMovieError?.message || categoriesError?.message}</div>;
  }

  return (
    <>
      {!displayVideo ? 
      (
        <>
          <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} categories={categories} isLoading={loadingCategories} />
          {topLikedMovie && <TopMovie movie={topLikedMovie} />}
          {categories && <MoviesList categories={categories} />}
          <Chat />
          {modalState && <UserSettings />}
        </>
      ) : <VideoStreaming src="https://storage.googleapis.com/shaka-demo-assets/angel-one/dash.mpd" />}

    </>
  );
};