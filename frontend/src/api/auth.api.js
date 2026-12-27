import axiosInstance from "../utils/axiosInstance";

export const apiCheckAuth   = async () => {
    const {data} = await axiosInstance.get('/api/user/check-auth')
    return data;
}