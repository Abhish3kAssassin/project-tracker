import { PRIORITIES, STATUSES, USERS } from './constants';
import { addDays, formatDateInput, startOfMonth } from './date';
import { Task } from '../types';

const verbs = ['Design', 'Refine', 'Review', 'Ship', 'Document', 'Audit', 'Rebuild', 'Prototype', 'Validate', 'Track'];
const objects = ['dashboard', 'workflow', 'board', 'billing flow', 'editor', 'timeline', 'search panel', 'permissions', 'mobile handoff', 'report'];
const qualifiers = ['for Q2', 'for launch', 'for ops', 'with edge cases', 'for client demo', 'for enterprise', 'with analytics', 'for migration', 'for alerts', 'for accessibility'];

const randomOf = <T,>(items: T[], seed: number) => items[seed % items.length];

export const generateTasks = (count = 500): Task[] => {
  const base = startOfMonth(new Date());

  return Array.from({ length: count }, (_, index) => {
    const title = `${randomOf(verbs, index)} ${randomOf(objects, index * 3 + 1)} ${randomOf(qualifiers, index * 7 + 2)}`;
    const assignee = USERS[index % USERS.length];
    const priority = PRIORITIES[index % PRIORITIES.length];
    const status = STATUSES[index % STATUSES.length];
    const startOffset = (index * 5) % 40 - 10;
    const dueOffset = startOffset + 1 + ((index * 11) % 18);
    const missingStart = index % 9 === 0;
    const overdueBump = index % 8 === 0 ? -12 : 0;

    const startDate = missingStart ? null : formatDateInput(addDays(base, startOffset + overdueBump));
    const dueDate = formatDateInput(addDays(base, dueOffset + overdueBump));

    return {
      id: `task-${index + 1}`,
      title,
      description: `Handle ${title.toLowerCase()} and keep all stakeholders aligned.`,
      assigneeId: assignee.id,
      priority,
      status,
      startDate,
      dueDate,
    };
  });
};
