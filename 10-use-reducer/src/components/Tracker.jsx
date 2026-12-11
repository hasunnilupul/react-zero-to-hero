import { useEffect, useRef, useState } from 'react';
import { useTasksDispatch, useTasksState } from '../context/TasksContext.jsx';
import { FILTERS } from '../filters.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { makeSampleTexts } from '../summary.js';
import { createTask } from '../tasksReducer.js';
import FilterBar from './FilterBar.jsx';
import SearchBox from './SearchBox.jsx';
import TaskForm from './TaskForm.jsx';
import TaskList from './TaskList.jsx';
import UndoBar from './UndoBar.jsx';

const SAMPLE_COUNT = 2000;

export default function Tracker() {
  const { tasks } = useTasksState();
  const dispatch = useTasksDispatch();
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
      <FilterBar tasks={tasks} filterId={filterId} onChange={setFilterId} />
      <UndoBar />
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
