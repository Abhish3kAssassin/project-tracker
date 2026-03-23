import { useEffect, useMemo, useState } from 'react';
import { USERS } from './lib/constants';
import { PresenceUser, Task } from './types';

export const usePresence = (tasks: Task[]) => {
  const [presence, setPresence] = useState<PresenceUser[]>([]);

  useEffect(() => {
    if (!tasks.length) return;

    const simulated = USERS.slice(0, 4).map((user, index) => ({
      id: user.id,
      name: user.name,
      color: user.color,
      taskId: tasks[(index * 11) % tasks.length].id,
    }));
    setPresence(simulated);

    const timer = window.setInterval(() => {
      setPresence((current) =>
        current
          .slice(0, 2 + Math.floor(Math.random() * 3))
          .map((item, index) => ({
            ...item,
            taskId: tasks[(Math.floor(Math.random() * tasks.length) + index) % tasks.length].id,
          })),
      );
    }, 2200);

    return () => window.clearInterval(timer);
  }, [tasks]);

  const map = useMemo(() => {
    const taskMap = new Map<string, PresenceUser[]>();
    presence.forEach((user) => {
      const list = taskMap.get(user.taskId) ?? [];
      list.push(user);
      taskMap.set(user.taskId, list);
    });
    return taskMap;
  }, [presence]);

  return { presence, presenceByTask: map };
};
