import { axiosInstance } from "./axiosInstace";

export const login = async(personalNumber: string) => {
    const res = await axiosInstance.post(`/login`, {personalNumber: personalNumber})
    return res.data;
}

export const signOut = async() => {
    const res = await axiosInstance.post(`/logout`,{})
    return res;
}