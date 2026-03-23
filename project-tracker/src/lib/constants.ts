import { Priority, TaskStatus, User } from '../types';

export const STATUSES: TaskStatus[] = ['To Do', 'In Progress', 'In Review', 'Done'];
export const PRIORITIES: Priority[] = ['Critical', 'High', 'Medium', 'Low'];

export const USERS: User[] = [
  { id: 'u1', name: 'Ava Stone', color: '#8b5cf6' },
  { id: 'u2', name: 'Noah Kim', color: '#f97316' },
  { id: 'u3', name: 'Mia Lopez', color: '#14b8a6' },
  { id: 'u4', name: 'Liam Shah', color: '#ef4444' },
  { id: 'u5', name: 'Emma Reed', color: '#3b82f6' },
  { id: 'u6', name: 'Ethan Gray', color: '#22c55e' },
];

export const PRIORITY_WEIGHT: Record<Priority, number> = {
  Critical: 4,
  High: 3,
  Medium: 2,
  Low: 1,
};
