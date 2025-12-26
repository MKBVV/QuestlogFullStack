import axios from "axios";
import type { Quest } from "@/types";

const BASE_URL = "/api/quests";

const getAllQuests = async (): Promise<Quest[]> => {
  const response = await axios.get(`${BASE_URL}`);
  return response.data;
};

const getQuest = async (id: string): Promise<Quest> => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
};

const createQuest = async (
  title: string,
  description?: string,
  status?: string,
  campaign?: string
): Promise<Quest> => {
  const response = await axios.post(`${BASE_URL}`, {
    title,
    description,
    status,
    campaign,
  });
  return response.data.quest;
};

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
