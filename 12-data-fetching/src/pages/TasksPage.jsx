import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import FilterBar from '../components/FilterBar.jsx';
import LoadError from '../components/LoadError.jsx';
import SearchBox from '../components/SearchBox.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskList from '../components/TaskList.jsx';
import { FILTERS, filterIdFromParams } from '../filters.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useTasks } from '../queries/tasks.js';

export default function TasksPage() {
  const { data: tasks, isPending, isError, error, refetch } = useTasks();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);
  const searchRef = useRef(null);

  const filterId = filterIdFromParams(searchParams);

  function handleFilterChange(id) {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      if (id === 'all') next.delete('filter');
      else next.set('filter', id);
      return next;
    });
  }

  useEffect(() => {
    function handleKeyDown(event) {
      const tag = document.activeElement?.tagName;
      if (event.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const remaining = tasks?.filter((task) => !task.completed).length ?? 0;
  useDocumentTitle(remaining > 0 ? `(${remaining}) Task Tracker` : 'Task Tracker');

  const activeFilter = FILTERS.find((filter) => filter.id === filterId);
  const needle = debouncedQuery.trim().toLowerCase();

  return (
    <>
      <TaskForm />
      <SearchBox ref={searchRef} value={query} onChange={setQuery} />

      {isPending && <p role="status">Loading tasks…</p>}
      {isError && <LoadError error={error} onRetry={refetch} />}

      {tasks !== undefined && (
        <>
          <FilterBar tasks={tasks} filterId={filterId} onChange={handleFilterChange} />
          <TaskList
            tasks={tasks
              .filter(activeFilter.matches)
              .filter((task) => task.text.toLowerCase().includes(needle))}
            hasTasks={tasks.length > 0}
            isSearching={needle !== ''}
            filterLabel={activeFilter.label}
          />
          <footer className="footer">
            <span>
              {remaining} {remaining === 1 ? 'task' : 'tasks'} left
            </span>
          </footer>
        </>
      )}
    </>
  );
}
