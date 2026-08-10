import axios from "axios"

export const axiosCore = axios.create({
  withCredentials: true,
});