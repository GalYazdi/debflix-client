import type { QueryFunctionContext } from "@tanstack/react-query";
import axios from "axios";
import { axiosInstance } from "./axiosInstace";
import config from "~/public/config.json"

export const fetchMovies = async () => {
  
  const res = await axios.get(`${config.MOVIES_URL}/getAll`);
  return res.data;
};

export const fetchByCategory = async ({pageParam = 0, queryKey}: QueryFunctionContext<string[]>) => {
  const [, category, pageSize] = queryKey
  
  const res = await axios.get(`${config.MOVIES_URL}/get`, {
    params: { category, page:pageParam, pageSize }, withCredentials: true
  });
  return res.data;
};

export const fetchMovie = async (id: string) => {
    
  const res = await axios.get(`${config.API_BASE_URL}/posts/${id}`);
  return res.data;
};

export const fetchNumOfMovies = async(category: string) => {
  const res = await axiosInstance.get(`/movies/getNum`, {params: {category}})
  return res.data;
};

export const fetchTopMovie = async () => {
  const res = await axiosInstance.get(`/movies/getTop`)
  return res.data;
};

export const fetchSearchedMovie = async (title: string) => {
  const res = await axiosInstance.get(`/movies/getSearched`,{params: {title}})
  return res.data;
}

export const updateLikes = async (ids: {movieId: string}) => {
  const { movieId } = ids;
  const res = await axiosInstance.post(`/movies/likeMovie`,null,
    { params: {movieId}, 
    withCredentials: true,
    headers: {
      'Content-Type': 'application/json'
    }
    })
  return res.data
}