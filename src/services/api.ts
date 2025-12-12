import axios, { AxiosInstance, AxiosError } from 'axios';
import type {
  Maze,
  GameSession,
  StartGameRequest,
  CompleteGameRequest,
  //
} from '../types';

// Create axios instance with base configuration
const apiClient: AxiosInstance = axios.create({
  baseURL: '/api', // Proxied through Vite to http://localhost:8000/api
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      // Server responded with error status
      console.error('API Error:', error.response.status, error.response.data);
    } else if (error.request) {
      // Request made but no response
      console.error('Network Error: No response from server');
    } else {
      // Error in request setup
      console.error('Request Error:', error.message);
    }
    return Promise.reject(error);
  }
);

// API Service
export const gameAPI = {
  // Maze endpoints
  async getMazes(): Promise<Maze[]> {
    const response = await apiClient.get<Maze[]>('/mazes/');
    return response.data;
  },

  async getMaze(id: number): Promise<Maze> {
    const response = await apiClient.get<Maze>(`/mazes/${id}/`);
    return response.data;
  },

  // Game session endpoints
  async startGame(data: StartGameRequest): Promise<GameSession> {
    const response = await apiClient.post<GameSession>('/sessions/start/', data);
    return response.data;
  },

  async completeGame(sessionId: number, data: CompleteGameRequest): Promise<GameSession> {
    const response = await apiClient.patch<GameSession>(`/sessions/${sessionId}/complete/`, data);
    return response.data;
  },

  async getSession(sessionId: number): Promise<GameSession> {
    const response = await apiClient.get<GameSession>(`/sessions/${sessionId}/`);
    return response.data;
  },

  async getAllSessions(): Promise<GameSession[]> {
    const response = await apiClient.get<GameSession[]>('/sessions/');
    return response.data;
  },
};

export default apiClient;
