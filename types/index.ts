export enum TaskStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
}

export interface User {
  id: string;
  username: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  userId: string;
}

export interface AuthCredentials {
  username: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
}

export interface CreateTaskDto {
  title: string;
  description: string;
}

export interface TaskFilterDto {
  status?: TaskStatus;
  search?: string;
}

export interface UpdateTaskStatusDto {
  status: TaskStatus;
}
