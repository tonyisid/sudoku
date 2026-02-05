import { NoteGrid } from '../types/game';

export function createEmptyNotes(): NoteGrid {
  return Array(9).fill(null).map(() => Array(9).fill(null).map(() => new Set<number>()));
}

export function cloneNotes(notes: NoteGrid): NoteGrid {
  return notes.map(row => row.map(cell => new Set(cell)));
}

export function addNote(notes: NoteGrid, row: number, col: number, num: number): void {
  notes[row][col].add(num);
}

export function removeNote(notes: NoteGrid, row: number, col: number, num: number): void {
  notes[row][col].delete(num);
}

export function clearNotes(notes: NoteGrid, row: number, col: number): void {
  notes[row][col].clear();
}

export function hasNote(notes: NoteGrid, row: number, col: number, num: number): boolean {
  return notes[row][col].has(num);
}

export function notesToJson(notes: NoteGrid): number[][][] {
  return notes.map(row =>
    row.map(cell => Array.from(cell))
  );
}

export function jsonToNotes(json: number[][][]): NoteGrid {
  return json.map(row =>
    row.map(cell => new Set(cell))
  );
}

export function getNotesCount(notes: NoteGrid, row: number, col: number): number {
  return notes[row][col].size;
}
