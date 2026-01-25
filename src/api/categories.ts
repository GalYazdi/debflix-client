import { axiosInstance } from "./axiosInstace";

export const fetchCategories = async() => {
    const res = await axiosInstance.get(`/categories/getNames`)
    return res.data;
};