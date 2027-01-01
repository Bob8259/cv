<script setup lang="ts">
import { computed } from "vue";
import type { Section } from "@/data/cv";
import { entryIds } from "@/utils/outline";
import CollapsibleSection from "./CollapsibleSection.vue";
import CvEntry from "./CvEntry.vue";

const props = defineProps<{ section: Section }>();

const entries = computed(() => props.section.entries ?? []);
const ids = computed(() => entryIds(props.section.id, entries.value));
</script>

<template>
  <CollapsibleSection :section="section">
    <CvEntry v-for="(entry, index) in entries" :id="ids[index]" :key="ids[index]" :entry="entry" />
  </CollapsibleSection>
</template>
