export const FILTERS = [
  { id: 'all', label: 'All', matches: () => true },
  { id: 'active', label: 'Active', matches: (task) => !task.completed },
  { id: 'completed', label: 'Completed', matches: (task) => task.completed },
];

// Reads ?filter=... from the URL. Anything unknown (or missing) means 'all',
// because a URL is user input and people edit it by hand.
export function filterIdFromParams(searchParams) {
  const value = searchParams.get('filter');
  return FILTERS.some((filter) => filter.id === value) ? value : 'all';
}
