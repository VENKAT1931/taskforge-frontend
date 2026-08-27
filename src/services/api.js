import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080"
});

api.interceptors.request.use((config) => {

  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;

export const getMyTasks = async () => {
  const response = await api.get("/tasks/my", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  return response.data;

  
};
export const getUsers = async () => {
  const response = await api.get("/users");
  return response.data;
};

export const createTask = async (task) => {
  const response = await api.post("/tasks", task);
  return response.data;
};

export const updateTaskStatus = async (taskId, status) => {

    const response = await api.put(
        `/tasks/${taskId}/status?status=${status}`
    );

    return response.data;

};

export const getAllTasks = async () => {

    const response = await api.get("/tasks");

    return response.data;

};

export const getTaskById = async (id) => {
  const response = await api.get(`/tasks/${id}`);
  return response.data;
};

export const updateTask = async (id, task) => {

  const response = await api.put(`/tasks/${id}`, task);

  return response.data;

};

export const deleteTask = async (id) => {

  const response = await api.delete(`/tasks/${id}`);

  return response.data;

};

export const getDashboardStats = async () => {

    const response = await api.get("/tasks/dashboard-stats");

    return response.data;

};