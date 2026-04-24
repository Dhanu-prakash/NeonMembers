import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const memberApi = axios.create({
  baseURL: API_BASE,
});

export const getMembers = async () => {
  const response = await memberApi.get("/members");
  return response.data;
};

export const getMember = async (id) => {
  const response = await memberApi.get(`/members/${id}`);
  return response.data;
};

export const createMember = async (formData) => {
  const response = await memberApi.post("/members", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const updateMember = async (id, formData) => {
  const response = await memberApi.put(`/members/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const deleteMember = async (id) => {
  const response = await memberApi.delete(`/members/${id}`);
  return response.data;
};
