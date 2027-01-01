<script setup lang="ts">
import type { Section, Skill } from "@/data/cv";
import CollapsibleSection from "./CollapsibleSection.vue";

defineProps<{ section: Section; skills: Skill[] }>();
</script>

<template>
  <CollapsibleSection :section="section">
    <dl class="skills">
      <template v-for="skill in skills" :key="skill.label">
        <dt>{{ skill.label }}</dt>
        <dd>{{ skill.value }}</dd>
      </template>
    </dl>
  </CollapsibleSection>
</template>
