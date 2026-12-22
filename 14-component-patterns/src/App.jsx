import { useState } from 'react';
import Card from './components/Card.jsx';
import MouseTracker from './components/MouseTracker.jsx';
import { Tab, TabList, TabPanel, Tabs } from './components/Tabs.jsx';
import { useDisclosure } from './hooks/useDisclosure.js';

function Faq({ question, children }) {
  const { isOpen, buttonProps, panelProps } = useDisclosure();
  return (
    <div className="faq">
      <button {...buttonProps}>{isOpen ? '−' : '+'} {question}</button>
      <p {...panelProps}>{children}</p>
    </div>
  );
}

export default function App() {
  const [plan, setPlan] = useState('free');

  return (
    <main>
      <h1>Component Design Patterns</h1>

      <Card title="Uncontrolled tabs">
        <Tabs defaultValue="install">
          <TabList label="Getting started">
            <Tab value="install">Install</Tab>
            <Tab value="run">Run</Tab>
            <Tab value="build">Build</Tab>
          </TabList>
          <TabPanel value="install"><code>pnpm install</code></TabPanel>
          <TabPanel value="run"><code>pnpm dev</code></TabPanel>
          <TabPanel value="build"><code>pnpm build</code></TabPanel>
        </Tabs>
      </Card>

      <Card
        title="Controlled tabs"
        actions={<button type="button" onClick={() => setPlan('pro')}>Jump to Pro</button>}
      >
        <p>The parent knows the plan: <strong data-testid="plan">{plan}</strong></p>
        <Tabs value={plan} onChange={setPlan}>
          <TabList label="Plans">
            <Tab value="free">Free</Tab>
            <Tab value="pro">Pro</Tab>
          </TabList>
          <TabPanel value="free">One project.</TabPanel>
          <TabPanel value="pro">Unlimited projects.</TabPanel>
        </Tabs>
      </Card>

      <Card title="Headless hook">
        <Faq question="Does the hook render anything?">No. It returns state and props.</Faq>
        <Faq question="Who picks the markup?">The component that calls it.</Faq>
      </Card>

      <Card title="Render prop">
        <MouseTracker>{({ x, y }) => <p>Pointer at {x}, {y}</p>}</MouseTracker>
      </Card>
    </main>
  );
}
