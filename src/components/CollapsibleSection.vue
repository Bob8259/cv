<script setup lang="ts">
import type { Section } from "@/data/cv";

defineProps<{ section: Section }>();
</script>

<template>
  <details :id="section.id" class="section" open>
    <summary class="section-summary">
      <h2 class="section-title">{{ section.title }}</h2>
      <span class="chevron" aria-hidden="true"></span>
    </summary>
    <div class="section-body">
      <slot />
    </div>
  </details>
</template>
