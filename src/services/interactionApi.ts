import axios from 'axios';

const API_BASE = 'http://localhost:4000';

export interface InteractionRecord {
  id?: number;
  hcpName?: string;
  hospital?: string;
  specialization?: string;
  interactionType?: string;
  interactionDate?: string;
  interactionTime?: string;
  attendees?: string;
  topicsDiscussed?: string;
  materialsShared?: string[] | string;
  samplesDistributed?: string[] | string;
  sentiment?: string;
  outcomes?: string;
  followUpRequired?: boolean;
  followUpDate?: string;
  followUpActions?: string;
  summary?: string;
  savedAt?: string;
}

export const saveInteraction = async (data: InteractionRecord): Promise<{ success: boolean; id?: number }> => {
  const response = await axios.post(`${API_BASE}/api/interactions`, data);
  return response.data;
};

export const getAllInteractions = async (): Promise<InteractionRecord[]> => {
  const response = await axios.get(`${API_BASE}/api/interactions`);
  return response.data;
};

export const deleteInteraction = async (id: number): Promise<void> => {
  await axios.delete(`${API_BASE}/api/interactions/${id}`);
};
