import { ViewMode } from '../types';

export const ViewTabs = ({ value, onChange }: { value: ViewMode; onChange: (view: ViewMode) => void }) => (
  <div className="tabs">
    {[
      ['kanban', 'Kanban Board'],
      ['list', 'List View'],
      ['timeline', 'Timeline / Gantt'],
    ].map(([key, label]) => (
      <button key={key} className={`tab ${value === key ? 'tab-active' : ''}`} onClick={() => onChange(key as ViewMode)}>
        {label}
      </button>
    ))}
  </div>
);
