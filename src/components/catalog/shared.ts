import type { BadgeProps } from "@/components/ui/badge";
import type { IconTileProps } from "@/components/ui/icon-tile";
import { sectionById, type Level, type SectionId } from "@/content";

/** Tom do Badge de cada nível. */
export const levelTone: Record<Level, NonNullable<BadgeProps["tone"]>> = {
  iniciante: "success",
  intermediario: "info",
  avancado: "warning",
};

/** Categoria do IconTile de cada seção (segue a ordem da trilha). */
export function sectionCategory(section: SectionId): NonNullable<IconTileProps["category"]> {
  return (sectionById[section]?.order ?? 1) as NonNullable<IconTileProps["category"]>;
}

export function conceptHash(id: string) {
  return `#conceito-${id}`;
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Rola até uma âncora da página. Espera um instante para que diálogos/sheets
 * abertos liberem o bloqueio de rolagem antes de rolar. Sem id, volta ao topo.
 */
export function scrollToAnchor(id: string | null, delay = 60) {
  if (typeof window === "undefined") return;
  window.setTimeout(() => {
    const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
    const url = `${window.location.pathname}${window.location.search}${id ? `#${id}` : ""}`;
    window.history.replaceState(window.history.state, "", url);
    if (!id) {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior, block: "start" });
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }, delay);
}
