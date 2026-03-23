import { humanDueLabel } from '../lib/date';
import { Priority, Task } from '../types';
import { UserAvatar, PresenceStack } from './Avatar';

const priorityClass: Record<Priority, string> = {
  Critical: 'badge-critical',
  High: 'badge-high',
  Medium: 'badge-medium',
  Low: 'badge-low',
};

interface Props {
  task: Task;
  presenceUsers: { id: string; name: string; color: string }[];
  dragging?: boolean;
  listeners?: {
    onPointerDown: (event: React.PointerEvent<HTMLDivElement>) => void;
  };
}

export const TaskCard = ({ task, presenceUsers, dragging, listeners }: Props) => {
  const due = humanDueLabel(task.dueDate);

  return (
    <div className={`task-card ${dragging ? 'dragging-source' : ''}`} {...listeners}>
      <div className="task-card-top">
        <span className={`badge ${priorityClass[task.priority]}`}>{task.priority}</span>
        <PresenceStack users={presenceUsers} />
      </div>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <div className="task-card-footer">
        <UserAvatar userId={task.assigneeId} />
        <span className={`due-label due-${due.tone}`}>{due.label}</span>
      </div>
    </div>
  );
};
