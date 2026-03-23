import { useMemo } from 'react';
import { applyFilters } from './lib/filtering';
import { useStore } from './store';
import { useUrlFilters } from './useUrlFilters';
import { usePresence } from './usePresence';
import { FilterBar } from './components/FilterBar';
import { ViewTabs } from './components/ViewTabs';
import { KanbanView } from './components/KanbanView';
import { ListView } from './components/ListView';
import { TimelineView } from './components/TimelineView';
import { PresenceStack } from './components/Avatar';

export default function App() {
  const { tasks, filters, view, dispatch } = useStore();
  const { clearFilters, hasActiveFilters } = useUrlFilters();
  const filteredTasks = useMemo(() => applyFilters(tasks, filters), [tasks, filters]);
  const { presence, presenceByTask } = usePresence(filteredTasks.length ? filteredTasks : tasks);

  return (
    <main className="app-shell">
      <section className="topbar panel">
        <div>
          <p className="eyebrow">Velozity assessment build</p>
          <h1>Multi-View Project Tracker</h1>
          <p className="subtle">One shared dataset, three views, custom drag-and-drop, URL-synced filters, and simulated collaboration.</p>
        </div>
        <div className="presence-summary">
          <PresenceStack users={presence} limit={3} />
          <span>{presence.length} people are viewing this board</span>
        </div>
      </section>

      <FilterBar hasActiveFilters={hasActiveFilters} onClear={clearFilters} />
      <div className="toolbar">
        <ViewTabs value={view} onChange={(next) => dispatch({ type: 'setView', view: next })} />
        <div className="results-meta">{filteredTasks.length} visible tasks</div>
      </div>

      {view === 'kanban' ? <KanbanView tasks={filteredTasks} presenceByTask={presenceByTask} /> : null}
      {view === 'list' ? <ListView tasks={filteredTasks} onClearFilters={clearFilters} /> : null}
      {view === 'timeline' ? <TimelineView tasks={filteredTasks} /> : null}
    </main>
  );
}
