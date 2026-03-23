import { useMemo, useRef, useState } from 'react';
import { sortTasks } from '../lib/filtering';
import { humanDueLabel } from '../lib/date';
import { Task } from '../types';
import { UserAvatar } from './Avatar';
import { useStore } from '../store';
import { USERS } from '../lib/constants';

const ROW_HEIGHT = 64;
const BUFFER = 5;

export const ListView = ({ tasks, onClearFilters }: { tasks: Task[]; onClearFilters: () => void }) => {
  const { sort, dispatch } = useStore();
  const sorted = useMemo(() => sortTasks(tasks, sort), [tasks, sort]);
  const [scrollTop, setScrollTop] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const viewportHeight = 520;
  const startIndex = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - BUFFER);
  const endIndex = Math.min(sorted.length, Math.ceil((scrollTop + viewportHeight) / ROW_HEIGHT) + BUFFER);
  const visible = sorted.slice(startIndex, endIndex);
  const topPad = startIndex * ROW_HEIGHT;
  const totalHeight = sorted.length * ROW_HEIGHT;

  const toggleSort = (key: 'title' | 'priority' | 'dueDate') => {
    const direction = sort.key === key && sort.direction === 'asc' ? 'desc' : 'asc';
    dispatch({ type: 'setSort', sort: { key, direction } });
  };

  if (!tasks.length) {
    return (
      <div className="empty-state large-empty panel">
        <h3>No tasks match these filters</h3>
        <p>Try broadening the filters or clear everything to restore the full dataset.</p>
        <button className="primary-button" onClick={onClearFilters}>
          Clear filters
        </button>
      </div>
    );
  }

  return (
    <section className="panel list-panel">
      <div className="list-head">
        {[
          ['title', 'Title'],
          ['priority', 'Priority'],
          ['dueDate', 'Due Date'],
          ['status', 'Status'],
          ['assignee', 'Assignee'],
        ].map(([key, label]) => (
          <button
            key={key}
            className={`head-cell ${sort.key === key ? 'head-active' : ''}`}
            onClick={() => (key === 'status' || key === 'assignee' ? undefined : toggleSort(key as 'title' | 'priority' | 'dueDate'))}
          >
            <span>{label}</span>
            {sort.key === key ? <span>{sort.direction === 'asc' ? '↑' : '↓'}</span> : null}
          </button>
        ))}
      </div>

      <div className="list-viewport" ref={viewportRef} onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}>
        <div style={{ height: totalHeight, position: 'relative' }}>
          <div style={{ transform: `translateY(${topPad}px)` }}>
            {visible.map((task) => {
              const assignee = USERS.find((user) => user.id === task.assigneeId)!;
              const due = humanDueLabel(task.dueDate);
              return (
                <div className="list-row" key={task.id} style={{ height: ROW_HEIGHT }}>
                  <div>
                    <strong>{task.title}</strong>
                    <small>{task.description}</small>
                  </div>
                  <div>{task.priority}</div>
                  <div className={`due-${due.tone}`}>{due.label}</div>
                  <div>
                    <select
                      value={task.status}
                      onChange={(e) => dispatch({ type: 'patchTask', taskId: task.id, patch: { status: e.target.value as Task['status'] } })}
                    >
                      <option>To Do</option>
                      <option>In Progress</option>
                      <option>In Review</option>
                      <option>Done</option>
                    </select>
                  </div>
                  <div className="assignee-cell">
                    <UserAvatar userId={assignee.id} size={28} />
                    <span>{assignee.name}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="list-footer">Showing {sorted.length} tasks with virtual scrolling and a 5-row buffer.</div>
    </section>
  );
};
