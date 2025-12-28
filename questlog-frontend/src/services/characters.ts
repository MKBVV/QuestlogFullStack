import axios from "axios";
import type { Character } from "@/types";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
const BASE_URL = `${API_BASE}/api/characters`;

const getAllCharacters = async (): Promise<Character[]> => {
  const response = await axios.get(`${BASE_URL}`);
  return response.data;
};

const getCharacter = async (id: string): Promise<Character> => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
};

const createCharacter = async (
  name: string,
  classType: string,
  race: string,
  gender: string,
  level: number,
  campaign: string
): Promise<Character> => {
  const response = await axios.post(`${BASE_URL}`, {
    name,
    class: classType,
    race,
    gender,
    level,
    campaign,
  });
  return response.data.character;
};

const updateCharacter = async (
  id: string,
  name?: string,
  classType?: string,
  race?: string,
  level?: number,
  gender?: string
): Promise<Character> => {
  const response = await axios.put(`${BASE_URL}/${id}`, {
    name,
    class: classType,
    race,
    level,
    gender,
  });
  return response.data.character;
};

const deleteCharacter = async (id: string): Promise<void> => {
  await axios.delete(`${BASE_URL}/${id}`);
};

export default {
  getAllCharacters,
  getCharacter,
  createCharacter,
  updateCharacter,
  deleteCharacter,
};
