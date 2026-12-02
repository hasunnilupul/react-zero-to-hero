import { useEffect, useRef, useState } from 'react';
import { TaskActionsProvider } from '../context/TaskActionsContext.jsx';
import { FILTERS } from '../filters.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useTasks } from '../hooks/useTasks.js';
import { makeSampleTexts } from '../summary.js';
import FilterBar from './FilterBar.jsx';
import SearchBox from './SearchBox.jsx';
import TaskForm from './TaskForm.jsx';
import TaskList from './TaskList.jsx';

const SAMPLE_COUNT = 2000;

// This is the Article 8 App, minus the heading (Header owns that now).
export default function Tracker() {
  const { tasks, addTask, addMany, toggleTask, editTask, deleteTask, clearCompleted } =
    useTasks();
  const [filterId, setFilterId] = useState('all');
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);
  const searchRef = useRef(null);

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

  return (
    <TaskActionsProvider onToggle={toggleTask} onEdit={editTask} onDelete={deleteTask}>
      <TaskForm onAdd={addTask} />
      <SearchBox ref={searchRef} value={query} onChange={setQuery} />
      <FilterBar tasks={tasks} filterId={filterId} onChange={setFilterId} />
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
          <button type="button" onClick={() => addMany(makeSampleTexts(SAMPLE_COUNT, tasks.length))}>
            Add {SAMPLE_COUNT.toLocaleString()} sample tasks
          </button>
          {completedCount > 0 && (
            <button type="button" onClick={clearCompleted}>
              Clear completed ({completedCount})
            </button>
          )}
        </span>
      </footer>
    </TaskActionsProvider>
  );
}
