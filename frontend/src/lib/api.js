import api from "./axios";

 //=======Users==========
 export const registerUser = async(userData) => {
    const { data } = await api.post("/users/register", userData);
    return data;
 }

  export const guestLogin = async(userData) => {
    const { data } = await api.post("/users/guest", userData);
    return data;
 }

  export const loginUser = async(userData) => {
    const { data } = await api.post("/users/login", userData);
    return data;
 }