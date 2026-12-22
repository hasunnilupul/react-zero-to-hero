import { createContext, use, useId } from 'react';
import { useControllableState } from '../hooks/useControllableState.js';

const TabsContext = createContext(null);

function useTabs() {
  const context = use(TabsContext);
  if (context === null) throw new Error('Tab parts must be used inside <Tabs>.');
  return context;
}

export function Tabs({ value, defaultValue, onChange, children }) {
  const [selected, select] = useControllableState({ value, defaultValue, onChange });
  const baseId = useId();

  return <TabsContext value={{ selected, select, baseId }}>{children}</TabsContext>;
}

export function TabList({ label, children }) {
  function handleKeyDown(event) {
    const tabs = [...event.currentTarget.querySelectorAll('[role="tab"]')];
    const index = tabs.indexOf(document.activeElement);
    const last = tabs.length - 1;
    const target = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];

    if (index === -1 || target === undefined) return;
    event.preventDefault();
    tabs[target].focus();
    tabs[target].click();
  }

  return (
    <div role="tablist" aria-label={label} className="tab-list" onKeyDown={handleKeyDown}>
      {children}
    </div>
  );
}

export function Tab({ value, children }) {
  const { selected, select, baseId } = useTabs();
  const isSelected = selected === value;

  return (
    <button
      type="button"
      role="tab"
      id={`${baseId}-tab-${value}`}
      aria-controls={`${baseId}-panel-${value}`}
      aria-selected={isSelected}
      tabIndex={isSelected ? 0 : -1}
      onClick={() => select(value)}
    >
      {children}
    </button>
  );
}

export function TabPanel({ value, children }) {
  const { selected, baseId } = useTabs();

  return (
    <div
      role="tabpanel"
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      hidden={selected !== value}
      tabIndex={0}
    >
      {children}
    </div>
  );
}
