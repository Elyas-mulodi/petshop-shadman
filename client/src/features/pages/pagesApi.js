import axiosInstance from "../../utils/axiosInstance";

export const getPageContent = (key) => axiosInstance.get(`/pages/${key}`);
export const savePageContent = (key, payload) => axiosInstance.put(`/pages/${key}`, payload);