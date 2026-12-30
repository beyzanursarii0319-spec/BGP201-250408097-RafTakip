export interface Shelf {
  id: string;
  name: string;
  category: string;
  location: string;
  level: number; // doluluk yüzdesi (0-100)
  barcode: string;
}
export type ShelfInput = Omit<Shelf, 'id'>;

export type LogType = 'added' | 'updated' | 'refilled' | 'deleted';

export interface ShelfLog {
  id: string;
  shelfName: string;
  staff: string;
  type: LogType;
  level: number;
  createdAt: Date;
}

export interface Product {
  name: string;
  category: string;
}
