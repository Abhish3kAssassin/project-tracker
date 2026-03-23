import { endOfMonth, startOfMonth } from '../lib/date';
import { Task } from '../types';

const priorityClass: Record<Task['priority'], string> = {
  Critical: 'bar-critical',
  High: 'bar-high',
  Medium: 'bar-medium',
  Low: 'bar-low',
};

export const TimelineView = ({ tasks }: { tasks: Task[] }) => {
  const today = new Date();
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(today);
  const daysInMonth = monthEnd.getDate();
  const todayIndex = today.getDate() - 1;

  return (
    <section className="panel timeline-panel">
      <div className="timeline-grid" style={{ minWidth: 980 }}>
        <div className="timeline-header-row">
          <div className="timeline-task-col">Task</div>
          <div className="timeline-days" style={{ gridTemplateColumns: `repeat(${daysInMonth}, minmax(36px, 1fr))` }}>
            {Array.from({ length: daysInMonth }, (_, index) => (
              <div className="timeline-day" key={index}>
                {index + 1}
              </div>
            ))}
            <div className="today-line" style={{ left: `calc(${((todayIndex + 0.5) / daysInMonth) * 100}% - 1px)` }} />
          </div>
        </div>

        {tasks.map((task) => {
          const due = new Date(task.dueDate);
          const start = task.startDate ? new Date(task.startDate) : due;
          const clampedStart = Math.max(0, start.getDate() - 1);
          const clampedEnd = Math.min(daysInMonth - 1, due.getDate() - 1);
          const left = (clampedStart / daysInMonth) * 100;
          const width = Math.max(2.5, ((clampedEnd - clampedStart + 1) / daysInMonth) * 100);

          return (
            <div className="timeline-row" key={task.id}>
              <div className="timeline-task-col">
                <strong>{task.title}</strong>
                <small>{task.startDate ? `${task.startDate} → ${task.dueDate}` : `Due on ${task.dueDate}`}</small>
              </div>
              <div className="timeline-track">
                <div className={`timeline-bar ${priorityClass[task.priority]}`} style={{ left: `${left}%`, width: `${width}%` }}>
                  <span>{task.priority}</span>
                </div>
                <div className="today-line" style={{ left: `calc(${((todayIndex + 0.5) / daysInMonth) * 100}% - 1px)` }} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
