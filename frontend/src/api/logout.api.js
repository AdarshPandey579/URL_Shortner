import axiosInstance from "../utils/axiosInstance";

export const apiLogoutUser = async () => {
    const {data} = await axiosInstance.get('/api/user/logout')
    return data;
}