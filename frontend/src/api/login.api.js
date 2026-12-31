import axiosInstance from "../utils/axiosInstance";

export const apiLoginUser = async (form) => {
    const responce = await axiosInstance.post('/api/user/login', form)
    return responce;
}