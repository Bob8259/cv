import { onBeforeUnmount, onMounted, ref } from "vue";

/**
 * Tracks which section or entry is currently at the top of the viewport, so the
 * document outline can highlight it and follow along as the page scrolls.
 */
export function useScrollSpy() {
  const activeId = ref("");
  let frame = 0;

  function update() {
    frame = 0;
    const threshold = 120;
    const targets = document.querySelectorAll<HTMLElement>(".content .section, .content .entry");
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

    let current: HTMLElement | null = null;
    let firstVisible: HTMLElement | null = null;
    let lastVisible: HTMLElement | null = null;

    for (const el of targets) {
      // Entries inside a collapsed section are not rendered — skip them.
      if (el.closest("details:not([open])")) continue;
      firstVisible ??= el;
      lastVisible = el;
      if (el.getBoundingClientRect().top <= threshold) current = el;
    }

    // Above the first section (top of the page) the first section is current;
    // the last section is often too short to reach the threshold, so at the
    // bottom of the page the final visible target is current instead.
    if (atBottom && lastVisible) current = lastVisible;
    activeId.value = (current ?? firstVisible)?.id ?? "";
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  onMounted(() => {
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Collapsing or expanding a section moves everything below it.
    document.addEventListener("toggle", schedule, true);
  });

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    document.removeEventListener("toggle", schedule, true);
  });

  return { activeId };
}
