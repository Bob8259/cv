<script setup lang="ts">
import type { Entry } from "@/data/cv";

defineProps<{ entry: Entry }>();
</script>

<template>
  <div class="entry">
    <div class="entry-head">
      <h3 class="entry-title" :class="{ italic: entry.italic }" v-html="entry.title"></h3>
      <div v-if="entry.meta || entry.gpa" class="entry-head-side">
        <span v-if="entry.meta" class="entry-meta">{{ entry.meta }}</span>
        <span v-if="entry.gpa" class="entry-gpa">{{ entry.gpa }}</span>
      </div>
    </div>

    <p v-if="entry.subtitle" class="entry-subtitle">{{ entry.subtitle }}</p>
    <p v-if="entry.note" class="entry-note">{{ entry.note }}</p>

    <p v-if="entry.links?.length" class="entry-links">
      <a
        v-for="link in entry.links"
        :key="link.href"
        :href="link.href"
        :target="link.href.startsWith('mailto:') ? undefined : '_blank'"
        :rel="link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
        >{{ link.label }}</a
      >
    </p>

    <ul v-if="entry.bullets?.length" class="entry-bullets">
      <li v-for="(bullet, index) in entry.bullets" :key="index" v-html="bullet"></li>
    </ul>
  </div>
</template>
