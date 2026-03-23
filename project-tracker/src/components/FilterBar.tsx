import { PRIORITIES, STATUSES, USERS } from '../lib/constants';
import { Filters, Priority, TaskStatus } from '../types';
import { useStore } from '../store';

const toggleValue = <T extends string>(list: T[], value: T) =>
  list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

interface Props {
  hasActiveFilters: boolean;
  onClear: () => void;
}

export const FilterBar = ({ hasActiveFilters, onClear }: Props) => {
  const { filters, dispatch } = useStore();

  const update = (patch: Partial<Filters>) => dispatch({ type: 'setFilters', filters: { ...filters, ...patch } });

  return (
    <section className="panel filter-bar">
      <div className="filter-row">
        <FilterGroup title="Status">
          {STATUSES.map((status) => (
            <button
              key={status}
              className={`chip ${filters.statuses.includes(status) ? 'chip-active' : ''}`}
              onClick={() => update({ statuses: toggleValue(filters.statuses, status as TaskStatus) })}
            >
              {status}
            </button>
          ))}
        </FilterGroup>

        <FilterGroup title="Priority">
          {PRIORITIES.map((priority) => (
            <button
              key={priority}
              className={`chip ${filters.priorities.includes(priority) ? 'chip-active' : ''}`}
              onClick={() => update({ priorities: toggleValue(filters.priorities, priority as Priority) })}
            >
              {priority}
            </button>
          ))}
        </FilterGroup>

        <FilterGroup title="Assignee">
          {USERS.map((user) => (
            <button
              key={user.id}
              className={`chip ${filters.assigneeIds.includes(user.id) ? 'chip-active' : ''}`}
              onClick={() => update({ assigneeIds: toggleValue(filters.assigneeIds, user.id) })}
            >
              {user.name}
            </button>
          ))}
        </FilterGroup>
      </div>

      <div className="filter-dates">
        <label>
          <span>Due from</span>
          <input type="date" value={filters.dueFrom} onChange={(e) => update({ dueFrom: e.target.value })} />
        </label>
        <label>
          <span>Due to</span>
          <input type="date" value={filters.dueTo} onChange={(e) => update({ dueTo: e.target.value })} />
        </label>
        {hasActiveFilters ? (
          <button className="secondary-button" onClick={onClear}>
            Clear all filters
          </button>
        ) : null}
      </div>
    </section>
  );
};

const FilterGroup = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="filter-group">
    <span className="filter-title">{title}</span>
    <div className="chip-wrap">{children}</div>
  </div>
);
