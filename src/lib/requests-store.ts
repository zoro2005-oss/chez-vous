import { useSyncExternalStore } from "react";

export type RequestKind = "visite" | "dossier";

export interface VisitRequestData {
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface ApplicationRequestData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  situation: string;
  income: string;
  guarantor: string;
  moveIn: string;
}

export type RequestPayload =
  { kind: "visite"; data: VisitRequestData } | { kind: "dossier"; data: ApplicationRequestData };

export type NewRequest = {
  listingId: string;
  listingTitle: string;
} & RequestPayload;

export type StoredRequest = {
  id: string;
  createdAt: string;
} & NewRequest;

const KEY = "nido:requests";
const listeners = new Set<() => void>();
let cache: StoredRequest[] | null = null;
const EMPTY: StoredRequest[] = [];

function read(): StoredRequest[] {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]") as unknown;
    cache = Array.isArray(parsed) ? (parsed as StoredRequest[]) : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: StoredRequest[]) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be unavailable (private mode); state still updates in memory.
  }
  listeners.forEach((listener) => listener());
}

export function addRequest(request: NewRequest) {
  write([{ ...request, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...read()]);
}

export function removeRequest(id: string) {
  write(read().filter((request) => request.id !== id));
}

export function clearRequests() {
  write([]);
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY) {
      cache = null;
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function useRequests() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
