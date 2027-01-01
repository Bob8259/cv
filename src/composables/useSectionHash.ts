import { onBeforeUnmount, onMounted } from "vue";

/**
 * Opens the collapsible section that contains the element named by the URL
 * hash (e.g. /#projects or an entry anchor) and keeps it in sync on
 * hashchange, so deep links never land on a closed section.
 */
export function useSectionHash() {
  function openFromHash() {
    let id = window.location.hash.slice(1);
    if (!id) return;
    try {
      id = decodeURIComponent(id);
    } catch {
      /* keep the raw hash */
    }

    const target = document.getElementById(id);
    if (!target) return;

    const details = target instanceof HTMLDetailsElement ? target : target.closest("details");
    if (details) details.open = true;
    target.scrollIntoView();
  }

  onMounted(() => {
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
  });

  onBeforeUnmount(() => window.removeEventListener("hashchange", openFromHash));
}
