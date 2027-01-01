<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import type { Section } from "@/data/cv";
import { buildOutline } from "@/utils/outline";
import { useScrollSpy } from "@/composables/useScrollSpy";
import { useI18n } from "@/i18n";
import OutlineList from "./OutlineList.vue";

const props = defineProps<{ name: string; sections: Section[] }>();
const outline = computed(() => buildOutline(props.sections));
const { t, toggleLocale } = useI18n();

const open = ref(false);
const sidebar = ref<HTMLElement | null>(null);
const toggleButton = ref<HTMLButtonElement | null>(null);
const { activeId } = useScrollSpy();

function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

async function openSidebar() {
  open.value = true;
  lockScroll(true);
  await nextTick();

  const current = sidebar.value?.querySelector<HTMLElement>("a[aria-current]");
  current?.scrollIntoView({ block: "nearest" });
  sidebar.value?.querySelector<HTMLElement>(".sidebar-close")?.focus();
}

function closeSidebar(returnFocus = true) {
  if (!open.value) return;
  open.value = false;
  lockScroll(false);
  if (returnFocus) toggleButton.value?.focus();
}

function onLinkClick(id: string) {
  const target = document.getElementById(id);
  if (target) {
    // Open the collapsible section that contains the target (if it is closed).
    const details = target instanceof HTMLDetailsElement ? target : target.closest("details");
    if (details) details.open = true;
  }
  closeSidebar(false);
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) closeSidebar();
}

onMounted(() => document.addEventListener("keydown", onKeydown));

onBeforeUnmount(() => {
  document.removeEventListener("keydown", onKeydown);
  lockScroll(false);
});
</script>

<template>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="topbar-name" href="#top">{{ name }}</a>

      <div class="topbar-actions">
        <button
          class="topbar-lang"
          type="button"
          :aria-label="t('switchLanguage')"
          @click="toggleLocale"
        >
          {{ t("switchLanguageShort") }}
        </button>

        <button
          ref="toggleButton"
          class="topbar-toggle"
          type="button"
          aria-controls="contents-sidebar"
          :aria-expanded="open"
          @click="open ? closeSidebar() : openSidebar()"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          {{ t("contents") }}
        </button>
      </div>
    </div>
  </header>

  <Transition name="fade">
    <div v-if="open" class="backdrop" @click="closeSidebar()"></div>
  </Transition>

  <Transition name="slide">
    <aside v-if="open" id="contents-sidebar" ref="sidebar" class="sidebar" :aria-label="t('contents')">
      <div class="sidebar-head">
        <p class="sidebar-title">{{ t("contents") }}</p>
        <button
          class="sidebar-close"
          type="button"
          :aria-label="t('closeContents')"
          @click="closeSidebar()"
        >
          &times;
        </button>
      </div>

      <nav class="toc" :aria-label="t('tocLabel')">
        <OutlineList :nodes="outline" :active-id="activeId" @navigate="onLinkClick" />
      </nav>
    </aside>
  </Transition>
</template>
