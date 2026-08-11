import { TaskPriority, TaskStatus } from './constants';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export interface Subtask {
  id: string;
  title: string;
  priority: TaskPriority;
  dueDate: string | null;
  done: boolean;
}

export interface TaskComment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  assignee: string | null;
  labels: string[];
  subtasks: Subtask[];
  comments: TaskComment[];
  createdAt: string;
  updatedAt: string;
}

function getToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('task-app-token');
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || `Request failed with ${res.status}`);
  }
  return res.status === 204 ? (undefined as T) : res.json();
}

// Only fields the backend DTOs accept — never spread a full Task object
// into these, since extra fields (id, userId, createdAt...) are rejected.
export interface TaskWritePayload {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string | null;
  assignee?: string | null;
  labels?: string[];
  subtasks?: Subtask[];
  comments?: TaskComment[];
}

export const api = {
  guestLogin: () =>
    request<{ token: string; user: { id: string; name: string } }>('/auth/guest', {
      method: 'POST',
    }),
  getTasks: () => request<Task[]>('/tasks'),
  getTask: (id: string) => request<Task>(`/tasks/${id}`),
  createTask: (data: TaskWritePayload) =>
    request<Task>('/tasks', { method: 'POST', body: JSON.stringify(data) }),
  updateTask: (id: string, data: TaskWritePayload) =>
    request<Task>(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteTask: (id: string) => request<{ success: boolean }>(`/tasks/${id}`, { method: 'DELETE' }),
};
