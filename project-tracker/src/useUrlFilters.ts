import { useEffect } from 'react';
import { initialFilters, useStore } from './store';
import { Filters, Priority, TaskStatus } from './types';
import { PRIORITIES, STATUSES } from './lib/constants';

const parseMulti = <T extends string>(value: string | null, allowed: readonly T[]) =>
  (value?.split(',').filter((item): item is T => allowed.includes(item as T)) ?? []);

export const parseFiltersFromUrl = (): Filters => {
  const params = new URLSearchParams(window.location.search);
  return {
    statuses: parseMulti(params.get('status'), STATUSES as readonly TaskStatus[]),
    priorities: parseMulti(params.get('priority'), PRIORITIES as readonly Priority[]),
    assigneeIds: params.get('assignee')?.split(',').filter(Boolean) ?? [],
    dueFrom: params.get('from') ?? '',
    dueTo: params.get('to') ?? '',
  };
};

const hasActiveFilters = (filters: Filters) =>
  filters.statuses.length || filters.priorities.length || filters.assigneeIds.length || filters.dueFrom || filters.dueTo;

export const useUrlFilters = () => {
  const { filters, dispatch } = useStore();

  useEffect(() => {
    dispatch({ type: 'setFilters', filters: parseFiltersFromUrl() });

    const onPopState = () => dispatch({ type: 'setFilters', filters: parseFiltersFromUrl() });
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [dispatch]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.statuses.length) params.set('status', filters.statuses.join(','));
    if (filters.priorities.length) params.set('priority', filters.priorities.join(','));
    if (filters.assigneeIds.length) params.set('assignee', filters.assigneeIds.join(','));
    if (filters.dueFrom) params.set('from', filters.dueFrom);
    if (filters.dueTo) params.set('to', filters.dueTo);

    const query = params.toString();
    const nextUrl = `${window.location.pathname}${query ? `?${query}` : ''}`;
    window.history.replaceState({}, '', nextUrl);
  }, [filters]);

  return {
    clearFilters: () => dispatch({ type: 'setFilters', filters: initialFilters }),
    hasActiveFilters: Boolean(hasActiveFilters(filters)),
  };
};
