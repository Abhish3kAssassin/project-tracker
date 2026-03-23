export type TaskStatus = 'To Do' | 'In Progress' | 'In Review' | 'Done';
export type Priority = 'Critical' | 'High' | 'Medium' | 'Low';
export type ViewMode = 'kanban' | 'list' | 'timeline';

export interface User {
  id: string;
  name: string;
  color: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assigneeId: string;
  priority: Priority;
  status: TaskStatus;
  startDate: string | null;
  dueDate: string;
}

export interface Filters {
  statuses: TaskStatus[];
  priorities: Priority[];
  assigneeIds: string[];
  dueFrom: string;
  dueTo: string;
}

export type SortKey = 'title' | 'priority' | 'dueDate';
export type SortDirection = 'asc' | 'desc';

export interface SortState {
  key: SortKey;
  direction: SortDirection;
}

export interface PresenceUser {
  id: string;
  name: string;
  color: string;
  taskId: string;
}
