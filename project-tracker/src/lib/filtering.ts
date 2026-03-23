import { PRIORITY_WEIGHT } from './constants';
import { Filters, SortState, Task } from '../types';

export const applyFilters = (tasks: Task[], filters: Filters) => {
  return tasks.filter((task) => {
    if (filters.statuses.length && !filters.statuses.includes(task.status)) return false;
    if (filters.priorities.length && !filters.priorities.includes(task.priority)) return false;
    if (filters.assigneeIds.length && !filters.assigneeIds.includes(task.assigneeId)) return false;
    if (filters.dueFrom && task.dueDate < filters.dueFrom) return false;
    if (filters.dueTo && task.dueDate > filters.dueTo) return false;
    return true;
  });
};

export const sortTasks = (tasks: Task[], sort: SortState) => {
  const factor = sort.direction === 'asc' ? 1 : -1;

  return [...tasks].sort((a, b) => {
    let result = 0;

    if (sort.key === 'title') result = a.title.localeCompare(b.title);
    if (sort.key === 'priority') result = PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
    if (sort.key === 'dueDate') result = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();

    return result * factor;
  });
};
