import axiosInstance from "../utils/axiosInstance";

export const apiLogoutUser = async () => {
    await axiosInstance.get('/api/user/logout')
}