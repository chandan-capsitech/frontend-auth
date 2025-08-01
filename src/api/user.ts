import axios from "axios";

const API_URL = "http://localhost:5249/api/user";

const getAuthHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem("token")}`,
});

export const getProfile = async () => {
    const res = await axios.get(`${API_URL}/profile`, {
        headers: getAuthHeader(),
    });
    return res.data;
};

export const updateProfile = async (data: { username: string; email: string }) => {
    const res = await axios.put(`${API_URL}/profile`, data, {
        headers: getAuthHeader(),
    });
    return res.data;
};

export const uploadProfilePic = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await axios.post(`${API_URL}/upload`, formData, {
        headers: {
            ...getAuthHeader(),
            "Content-Type": "multipart/form-data",
        },
    });
    return res.data;
};