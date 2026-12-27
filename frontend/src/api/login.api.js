import axiosInstance from "../utils/axiosInstance";

export const apiLoginUser = async (form) => {
    const {data} = await axiosInstance.post('/api/user/login', form)
    return data;
}