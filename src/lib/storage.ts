import type { Attempt } from '../types';
const read = <T,>(key: string, fallback: T): T => { try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; } };
export const loadAttempts = () => read<Attempt[]>('preplab-attempts', []);
export const saveAttempts = (value: Attempt[]) => localStorage.setItem('preplab-attempts', JSON.stringify(value));
export const loadBookmarks = () => read<string[]>('preplab-bookmarks', []);
export const saveBookmarks = (value: string[]) => localStorage.setItem('preplab-bookmarks', JSON.stringify(value));
export const loadTheme = () => read<'light'|'dark'>('preplab-theme', 'light');
