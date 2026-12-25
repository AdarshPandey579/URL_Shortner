import axios from 'axios'

export const createShortURL = async (url) => {
    const {data} = await axios.post('/api/shorten', { originalUrl : url });
    return data;
}