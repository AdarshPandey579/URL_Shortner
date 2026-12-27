import axiosInstance from "../utils/axiosInstance";

export const apiRegisterUser = async (form) => {
    const {data} = await axiosInstance.post('/api/user/register', {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      })
    return data;
}