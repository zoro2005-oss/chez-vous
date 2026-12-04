import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
let open = false;

function emit() {
  listeners.forEach((l) => l());
}

export function openSearch() {
  if (open) return;
  open = true;
  emit();
}

export function closeSearch() {
  if (!open) return;
  open = false;
  emit();
}

export function setSearchOpen(next: boolean) {
  if (open === next) return;
  open = next;
  emit();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useSearchOpen() {
  return useSyncExternalStore(
    subscribe,
    () => open,
    () => false,
  );
}
