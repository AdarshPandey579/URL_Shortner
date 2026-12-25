import axiosInstance from "../utils/axiosInstance";

export const createShortURL = async (url) => {
    const {data} = await axiosInstance.post('/api/shorten', { originalUrl : url });
    return data;
}