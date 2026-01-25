import axios, { type AxiosInstance } from 'axios';
import config from "../../public/config.json"


export const axiosInstance: AxiosInstance = axios.create({
    baseURL: config.API_BASE_URL,
    withCredentials: true
})
