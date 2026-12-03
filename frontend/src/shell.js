import { createContext, useContext } from 'react';

// Lets pages ask the layout to refresh the sidebar counts after a change.
export const ShellContext = createContext({ refreshCounts: () => {} });
export const useShell = () => useContext(ShellContext);
