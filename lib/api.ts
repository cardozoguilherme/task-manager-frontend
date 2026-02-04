import axios, { AxiosError, AxiosInstance } from 'axios';
import { getToken, removeToken } from './auth';
import { AuthCredentials, AuthResponse, CreateTaskDto, Task, TaskFilterDto, TaskStatus, UpdateTaskStatusDto } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add token
    this.client.interceptors.request.use(
      (config) => {
        const token = getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor to handle 401 errors
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          removeToken();
          if (typeof window !== 'undefined') {
            window.location.href = '/signin';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async signUp(credentials: AuthCredentials): Promise<void> {
    await this.client.post('/auth/signup', credentials);
  }

  async signIn(credentials: AuthCredentials): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/signin', credentials);
    return response.data;
  }

  // Task endpoints
  async getTasks(filters?: TaskFilterDto): Promise<Task[]> {
    const params = new URLSearchParams();
    if (filters?.status) {
      params.append('status', filters.status);
    }
    if (filters?.search) {
      params.append('search', filters.search);
    }
    
    const queryString = params.toString();
    const url = queryString ? `/tasks?${queryString}` : '/tasks';
    
    const response = await this.client.get<Task[]>(url);
    return response.data;
  }

  async getTaskById(id: string): Promise<Task> {
    const response = await this.client.get<Task>(`/tasks/${id}`);
    return response.data;
  }

  async createTask(data: CreateTaskDto): Promise<Task> {
    const response = await this.client.post<Task>('/tasks', data);
    return response.data;
  }

  async updateTaskStatus(id: string, data: UpdateTaskStatusDto): Promise<Task> {
    const response = await this.client.patch<Task>(`/tasks/${id}/status`, data);
    return response.data;
  }

  async deleteTask(id: string): Promise<void> {
    await this.client.delete(`/tasks/${id}`);
  }
}

export const api = new ApiClient();
