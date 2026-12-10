/** Tiny per-server-instance cache so repeat page loads don't re-query the database for data that rarely changes. */
const store = new Map<string, { at: number; value: unknown; pending?: Promise<unknown> }>();

export async function ttlCached<T>(key: string, ttlMs: number, load: () => Promise<T>): Promise<T> {
  const hit = store.get(key);
  if (hit && Date.now() - hit.at < ttlMs) return hit.value as T;
  if (hit?.pending) return hit.pending as Promise<T>;
  const pending = load().then((value) => {
    store.set(key, { at: Date.now(), value });
    return value;
  }).catch((e) => {
    if (hit) store.set(key, { at: hit.at, value: hit.value }); // keep the stale copy rather than failing
    else store.delete(key);
    throw e;
  });
  store.set(key, { at: hit?.at ?? 0, value: hit?.value, pending });
  return pending;
}

export function clearTtlCache(prefix?: string) {
  for (const k of Array.from(store.keys())) if (!prefix || k.startsWith(prefix)) store.delete(k);
}
