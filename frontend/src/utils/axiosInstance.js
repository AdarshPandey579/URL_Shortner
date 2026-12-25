import axios from 'axios'

const axiosInstance = axios.create({
    baseURL : "http://localhost:5000",
    timeout : 10000 // 10sec
});

export default axiosInstance;