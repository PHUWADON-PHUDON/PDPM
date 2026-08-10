import { axiosCore } from "@/lib/configs/axiosCore";
import { RegisterType } from "../types/authType";

export const authService = {
    register: async (request: RegisterType) => {
        return axiosCore.post(`/api/auth/register`, request, {timeout: 120000});
    }
}