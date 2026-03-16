import axios from "axios";

const API = "http://localhost:5000/api/kanban";

export const getBoard = () => axios.get(API);

export const addTask = (data: any) => axios.post(API, data);

export const moveTask = (data: any) =>
  axios.put(`${API}/move`, data);

export const updateTask = (id: string, data: any) =>
  axios.put(`${API}/${id}`, data);

export const deleteTask = (id: string) =>
  axios.delete(`${API}/${id}`);
