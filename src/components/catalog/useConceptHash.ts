"use client";

import { useCallback, useSyncExternalStore } from "react";
import { conceptById } from "@/content";
import { conceptHash } from "./shared";

const HASH_PREFIX = "#conceito-";
const CHANGE_EVENT = "catalog:concepthash";

function subscribe(listener: () => void) {
  window.addEventListener("hashchange", listener);
  window.addEventListener("popstate", listener);
  window.addEventListener(CHANGE_EVENT, listener);
  return () => {
    window.removeEventListener("hashchange", listener);
    window.removeEventListener("popstate", listener);
    window.removeEventListener(CHANGE_EVENT, listener);
  };
}

function readHash(): string | null {
  const hash = window.location.hash;
  if (!hash.startsWith(HASH_PREFIX)) return null;
  const id = decodeURIComponent(hash.slice(HASH_PREFIX.length));
  return conceptById[id] ? id : null;
}

const getServerSnapshot = () => null;

/**
 * Conceito aberto sincronizado com location.hash (#conceito-<id>).
 * Abre ao carregar se houver hash; atualiza a URL com history.replaceState.
 */
export function useConceptHash() {
  const conceptId = useSyncExternalStore(subscribe, readHash, getServerSnapshot);

  const setConceptId = useCallback((id: string | null) => {
    const base = `${window.location.pathname}${window.location.search}`;
    const next = id && conceptById[id] ? `${base}${conceptHash(id)}` : base;
    window.history.replaceState(window.history.state, "", next);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const open = useCallback((id: string) => setConceptId(id), [setConceptId]);
  const close = useCallback(() => setConceptId(null), [setConceptId]);
  const onOpenChange = useCallback((next: boolean) => {
    if (!next) setConceptId(null);
  }, [setConceptId]);

  return { conceptId, setConceptId, open, close, onOpenChange };
}
