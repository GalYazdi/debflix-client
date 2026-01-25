import {type User} from "@debflix/schema"
import axios from "axios";
import config from "~/public/config.json"

export type userUpdateFields = {
    firstName: string;
    lastName: string;
    birthDate: Date;
};

export const fetchUserLikes = async()  => {
    const res = await axios.get(`${config.USERS_URL}/getLikes`, {withCredentials: true});
    return res.data;
}

    export const fetchUser = async() => {
        const res = await axios.get<User>(`${config.API_BASE_URL}/getUser`, {withCredentials: true});
        return res.data;
    }

export const updateUser = async(formData: FormData) => {
    const res = await axios.post(`${config.QUEUE_URL}/editUser`, formData, {withCredentials: true, headers: {
        "Content-Type": 'multipart/form-data'
    }});
    return res.data;
}

