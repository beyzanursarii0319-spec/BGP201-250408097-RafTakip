import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { listenShelves } from '../services/shelves';
import type { Shelf } from '../types';
import { useAuth } from './AuthContext';

interface ShelfState {
  shelves: Shelf[];
  loading: boolean;
  error: string;
}
const initial: ShelfState = { shelves: [], loading: true, error: '' };
const ShelfContext = createContext<ShelfState>(initial);

export function ShelfProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [state, setState] = useState<ShelfState>(initial);

  useEffect(() => {
    if (!user) {
      setState(initial);
      return;
    }
    return listenShelves(
      (shelves) => setState({ shelves, loading: false, error: '' }),
      () => setState({ shelves: [], loading: false, error: 'Raflar yüklenemedi.' }),
    );
  }, [user]);

  return <ShelfContext.Provider value={state}>{children}</ShelfContext.Provider>;
}

export const useShelves = () => useContext(ShelfContext);
