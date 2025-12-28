//campaign service handles all campaign related CRUD operations
import axios from "axios";
import type { Campaign } from "@/types";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
const BASE_URL = `${API_BASE}/api/campaigns`;

//get all campaigns accessible to the current user
const getAllCampaigns = async (): Promise<Campaign[]> => {
  const response = await axios.get(`${BASE_URL}`);
  return response.data;
};

//get specific campaign by id
const getCampaign = async (id: string): Promise<Campaign> => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
};

//create new campaign with title description and players list
const createCampaign = async (
  title: string,
  description?: string,
  players?: string[]
): Promise<Campaign> => {
  const response = await axios.post(`${BASE_URL}`, {
    title,
    description,
    players,
  });
  return response.data.campaign;
};

//update campaign with new title description and/or players list
const updateCampaign = async (
  id: string,
  title?: string,
  description?: string,
  players?: string[]
): Promise<Campaign> => {
  const response = await axios.put(`${BASE_URL}/${id}`, {
    title,
    description,
    players,
  });
  return response.data.campaign;
};

//delete campaign permanently by id
const deleteCampaign = async (id: string): Promise<void> => {
  await axios.delete(`${BASE_URL}/${id}`);
};

//add quest to campaign by linking quest id to campaign
const addQuestToCampaign = async (campaignId: string, questId: string): Promise<Campaign> => {
  const response = await axios.post(`${BASE_URL}/${campaignId}/quests`, {
    questId,
  });
  return response.data.campaign;
};

const updateQuestStatusInCampaign = async (
  campaignId: string,
  questId: string,
  status: "active" | "completed"
): Promise<Campaign> => {
  const response = await axios.put(`${BASE_URL}/${campaignId}/quests/${questId}`, {
    status,
  });
  return response.data.campaign;
};

const removeQuestFromCampaign = async (campaignId: string, questId: string): Promise<void> => {
  await axios.delete(`${BASE_URL}/${campaignId}/quests/${questId}`);
};

export default {
  getAllCampaigns,
  getCampaign,
  createCampaign,
  updateCampaign,
  deleteCampaign,
  addQuestToCampaign,
  updateQuestStatusInCampaign,
  removeQuestFromCampaign,
};
