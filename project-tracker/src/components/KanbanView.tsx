import { useEffect, useMemo, useRef, useState } from 'react';
import { STATUSES } from '../lib/constants';
import { Task, TaskStatus } from '../types';
import { TaskCard } from './TaskCard';
import { useStore } from '../store';

interface DragState {
  taskId: string;
  originStatus: TaskStatus;
  height: number;
  width: number;
  offsetX: number;
  offsetY: number;
  x: number;
  y: number;
  overStatus: TaskStatus | null;
}

export const KanbanView = ({
  tasks,
  presenceByTask,
}: {
  tasks: Task[];
  presenceByTask: Map<string, { id: string; name: string; color: string }[]>;
}) => {
  const { dispatch } = useStore();
  const [drag, setDrag] = useState<DragState | null>(null);
  const [dropStatus, setDropStatus] = useState<TaskStatus | null>(null);
  const dragGhost = useMemo(() => tasks.find((task) => task.id === drag?.taskId) ?? null, [drag?.taskId, tasks]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!drag) return;

    const move = (event: PointerEvent) => {
      const nextX = event.clientX - drag.offsetX;
      const nextY = event.clientY - drag.offsetY;
      const element = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>('[data-drop-status]');
      const nextStatus = (element?.dataset.dropStatus as TaskStatus | undefined) ?? null;
      setDropStatus(nextStatus);
      setDrag((current) => (current ? { ...current, x: nextX, y: nextY, overStatus: nextStatus } : current));
    };

    const end = () => {
      if (drag.overStatus) {
        dispatch({ type: 'moveTask', taskId: drag.taskId, status: drag.overStatus });
      }
      setDrag(null);
      setDropStatus(null);
    };

    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end, { once: true });
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
    };
  }, [drag, dispatch]);

  const grouped = useMemo(
    () =>
      STATUSES.map((status) => ({
        status,
        items: tasks.filter((task) => task.status === status),
      })),
    [tasks],
  );

  return (
    <div className="kanban-shell" ref={containerRef}>
      {grouped.map(({ status, items }) => (
        <section key={status} className={`kanban-column ${dropStatus === status ? 'drop-active' : ''}`} data-drop-status={status}>
          <header>
            <div>
              <h2>{status}</h2>
              <span>{items.length} tasks</span>
            </div>
          </header>
          <div className="kanban-scroll">
            {items.length === 0 ? (
              <div className="empty-state small-empty">
                <strong>No tasks here</strong>
                <span>Drag a card into {status.toLowerCase()} to populate this stage.</span>
              </div>
            ) : null}
            {items.map((task) => {
              const isDragging = drag?.taskId === task.id;
              return (
                <div key={task.id}>
                  {isDragging ? <div className="card-placeholder" style={{ height: drag.height }} /> : null}
                  <TaskCard
                    task={task}
                    presenceUsers={presenceByTask.get(task.id) ?? []}
                    dragging={isDragging}
                    listeners={{
                      onPointerDown: (event) => {
                        const rect = (event.currentTarget as HTMLDivElement).getBoundingClientRect();
                        (event.currentTarget as HTMLDivElement).setPointerCapture(event.pointerId);
                        setDrag({
                          taskId: task.id,
                          originStatus: task.status,
                          height: rect.height,
                          width: rect.width,
                          offsetX: event.clientX - rect.left,
                          offsetY: event.clientY - rect.top,
                          x: rect.left,
                          y: rect.top,
                          overStatus: task.status,
                        });
                      },
                    }}
                  />
                </div>
              );
            })}
          </div>
        </section>
      ))}

      {drag && dragGhost ? (
        <div
          className="drag-ghost"
          style={{ width: drag.width, height: drag.height, transform: `translate(${drag.x}px, ${drag.y}px)` }}
        >
          <TaskCard task={dragGhost} presenceUsers={presenceByTask.get(dragGhost.id) ?? []} />
        </div>
      ) : null}
    </div>
  );
};
