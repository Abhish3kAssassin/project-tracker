import React, { createContext, useContext, useMemo, useReducer } from 'react';
import { generateTasks } from './lib/data';
import { Filters, SortState, Task, TaskStatus, ViewMode } from './types';

interface State {
  tasks: Task[];
  view: ViewMode;
  filters: Filters;
  sort: SortState;
}

type Action =
  | { type: 'setView'; view: ViewMode }
  | { type: 'setFilters'; filters: Filters }
  | { type: 'patchTask'; taskId: string; patch: Partial<Task> }
  | { type: 'moveTask'; taskId: string; status: TaskStatus }
  | { type: 'setSort'; sort: SortState };

const initialFilters: Filters = {
  statuses: [],
  priorities: [],
  assigneeIds: [],
  dueFrom: '',
  dueTo: '',
};

const initialState: State = {
  tasks: generateTasks(520),
  view: 'kanban',
  filters: initialFilters,
  sort: { key: 'dueDate', direction: 'asc' },
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'setView':
      return { ...state, view: action.view };
    case 'setFilters':
      return { ...state, filters: action.filters };
    case 'patchTask':
      return {
        ...state,
        tasks: state.tasks.map((task) => (task.id === action.taskId ? { ...task, ...action.patch } : task)),
      };
    case 'moveTask':
      return {
        ...state,
        tasks: state.tasks.map((task) => (task.id === action.taskId ? { ...task, status: action.status } : task)),
      };
    case 'setSort':
      return { ...state, sort: action.sort };
    default:
      return state;
  }
};

interface StoreValue extends State {
  dispatch: React.Dispatch<Action>;
}

const StoreContext = createContext<StoreValue | null>(null);

export const StoreProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = useMemo(() => ({ ...state, dispatch }), [state]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export const useStore = () => {
  const value = useContext(StoreContext);
  if (!value) throw new Error('Store context missing');
  return value;
};

export { initialFilters };
