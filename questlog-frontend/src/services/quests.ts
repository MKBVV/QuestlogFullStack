//quest service handles all quest related CRUD operations
import axios from "axios";
import type { Quest } from "@/types";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
const BASE_URL = `${API_BASE}/api/quests`;

//get all quests available to the current user
const getAllQuests = async (): Promise<Quest[]> => {
  const response = await axios.get(`${BASE_URL}`);
  return response.data;
};

//get specific quest by id
const getQuest = async (id: string): Promise<Quest> => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
};

//create new quest with title and optional description
const createQuest = async (title: string, description?: string): Promise<Quest> => {
  const response = await axios.post(`${BASE_URL}`, {
    title,
    description,
  });
  return response.data.quest;
};

//update quest with new title description and/or status
const updateQuest = async (
  id: string,
  title?: string,
  description?: string,
  status?: string
): Promise<Quest> => {
  const response = await axios.put(`${BASE_URL}/${id}`, {
    title,
    description,
    status,
  });
  return response.data.quest;
};

//delete quest permanently by id
const deleteQuest = async (id: string): Promise<void> => {
  await axios.delete(`${BASE_URL}/${id}`);
};

export default {
  getAllQuests,
  getQuest,
  createQuest,
  updateQuest,
  deleteQuest,
};
