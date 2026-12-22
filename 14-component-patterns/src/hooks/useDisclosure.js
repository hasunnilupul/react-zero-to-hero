import { useId, useState } from 'react';

// Headless: state and accessibility, no markup and no styles.
export function useDisclosure(initialOpen = false) {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const panelId = useId();

  return {
    isOpen,
    buttonProps: {
      type: 'button',
      'aria-expanded': isOpen,
      'aria-controls': panelId,
      onClick: () => setIsOpen((open) => !open),
    },
    panelProps: { id: panelId, hidden: !isOpen },
  };
}
