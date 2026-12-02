import { useSyncExternalStore } from "react";

export type RequestKind = "visite" | "dossier";

export interface StoredRequest {
  id: string;
  kind: RequestKind;
  listingId: string;
  listingTitle: string;
  createdAt: string;
  data: Record<string, string>;
}

const KEY = "nido:requests";
const listeners = new Set<() => void>();
let cache: StoredRequest[] | null = null;
const EMPTY: StoredRequest[] = [];

function read(): StoredRequest[] {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(KEY) ?? "[]") as StoredRequest[];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: StoredRequest[]) {
  cache = next;
  localStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}

export function addRequest(r: Omit<StoredRequest, "id" | "createdAt">) {
  write([{ ...r, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...read()]);
}

export function removeRequest(id: string) {
  write(read().filter((r) => r.id !== id));
}

export function clearRequests() {
  write([]);
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useRequests() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
