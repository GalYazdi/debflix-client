import { axiosInstance } from "./axiosInstace";
import type { Actor } from "@debflix/types";

type NewActor = Omit<Actor, "_id">;

export const fetchAllActors = async () => {
  const res = await axiosInstance.get<Actor[]>(`actors/getAll`)
  return res.data;
};

export const fetchActors = async (page: number) => {
  const res = await axiosInstance.get<Actor[]>(`actors/get`, {params: {page}})
  return res.data;
};

export const addActor = async (actor: NewActor) => {
  const res = await axiosInstance.post<Actor>(`actors/add`, actor)
  return res.data;
};

export const fetchNumOfPages = async () => {
  const res = await axiosInstance.get(`actors/getNum`)
  return res.data;
}
