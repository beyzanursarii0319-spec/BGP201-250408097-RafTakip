import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, Timestamp, updateDoc } from 'firebase/firestore';
import type { LogType, Shelf, ShelfInput, ShelfLog } from '../types';
import { auth, db } from './firebase';

const shelvesRef = collection(db, 'shelves');
const logsRef = collection(db, 'logs');

const addLog = (type: LogType, shelfName: string, level: number) =>
  addDoc(logsRef, { type, shelfName, level, staff: auth.currentUser?.email ?? 'Sistem', createdAt: serverTimestamp() });

// Listeleme: veriler anlık olarak dinlenir
export const listenShelves = (onData: (items: Shelf[]) => void, onError: () => void) =>
  onSnapshot(shelvesRef, (snap) => onData(snap.docs.map((d) => ({ ...(d.data() as ShelfInput), id: d.id }))), onError);

export const listenLogs = (onData: (items: ShelfLog[]) => void, onError: () => void) =>
  onSnapshot(
    query(logsRef, orderBy('createdAt', 'desc')),
    (snap) =>
      onData(
        snap.docs.map((d) => {
          const data = d.data() as Omit<ShelfLog, 'id' | 'createdAt'> & { createdAt: Timestamp | null };
          return { ...data, id: d.id, createdAt: data.createdAt?.toDate() ?? new Date() };
        }),
      ),
    onError,
  );

export async function addShelf(input: ShelfInput) {
  await addDoc(shelvesRef, input);
  await addLog('added', input.name, input.level);
}

export async function updateShelf(id: string, input: ShelfInput, type: LogType = 'updated') {
  await updateDoc(doc(db, 'shelves', id), { ...input });
  await addLog(type, input.name, input.level);
}

export async function deleteShelf(shelf: Shelf) {
  await deleteDoc(doc(db, 'shelves', shelf.id));
  await addLog('deleted', shelf.name, shelf.level);
}
