import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import FilterBar from '../components/FilterBar.jsx';
import SearchBox from '../components/SearchBox.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskList from '../components/TaskList.jsx';
import { useTasksDispatch, useTasksState } from '../context/TasksContext.jsx';
import { FILTERS, filterIdFromParams } from '../filters.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { makeSampleTexts } from '../summary.js';
import { createTask } from '../tasksReducer.js';

const SAMPLE_COUNT = 2000;

export default function TasksPage() {
  const { tasks } = useTasksState();
  const dispatch = useTasksDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(''); // typed text stays in state, not in the URL
  const debouncedQuery = useDebounce(query, 300);
  const searchRef = useRef(null);

  // The filter lives in the URL: /tasks?filter=active. Refresh, bookmark and
  // share all keep it. An unknown value falls back to 'all'.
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

  const activeFilter = FILTERS.find((filter) => filter.id === filterId);
  const needle = debouncedQuery.trim().toLowerCase();
  const visibleTasks = tasks
    .filter(activeFilter.matches)
    .filter((task) => task.text.toLowerCase().includes(needle));
  const remaining = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.length - remaining;

  useDocumentTitle(remaining > 0 ? `(${remaining}) Task Tracker` : 'Task Tracker');

  function handleAdd(text) {
    dispatch({ type: 'added', task: createTask(text) });
  }

  function handleAddSamples() {
    const texts = makeSampleTexts(SAMPLE_COUNT, tasks.length);
    dispatch({ type: 'addedMany', tasks: texts.map((text) => createTask(text)) });
  }

  return (
    <>
      <TaskForm onAdd={handleAdd} />
      <SearchBox ref={searchRef} value={query} onChange={setQuery} />
      <FilterBar tasks={tasks} filterId={filterId} onChange={handleFilterChange} />
      <TaskList
        tasks={visibleTasks}
        hasTasks={tasks.length > 0}
        isSearching={needle !== ''}
        filterLabel={activeFilter.label}
      />
      <footer className="footer">
        <span>
          {remaining} {remaining === 1 ? 'task' : 'tasks'} left
        </span>
        <span className="actions">
          <button type="button" onClick={handleAddSamples}>
            Add {SAMPLE_COUNT.toLocaleString()} sample tasks
          </button>
          {completedCount > 0 && (
            <button type="button" onClick={() => dispatch({ type: 'completedCleared' })}>
              Clear completed ({completedCount})
            </button>
          )}
        </span>
      </footer>
    </>
  );
}
