import { onBeforeUnmount, onMounted, ref } from "vue";

export type Route = "cv" | "security";

function parseRoute(): Route {
  return window.location.hash.replace(/\/+$/, "") === "#/security" ? "security" : "cv";
}

/** Minimal hash-based routing: `#/security` shows the findings page, anything else the CV. */
export function useHashRoute() {
  const route = ref<Route>(parseRoute());

  function sync() {
    route.value = parseRoute();
  }

  onMounted(() => window.addEventListener("hashchange", sync));
  onBeforeUnmount(() => window.removeEventListener("hashchange", sync));

  return { route };
}
