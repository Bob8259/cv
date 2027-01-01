<script setup lang="ts">
import type { Profile } from "@/data/cv";

defineProps<{ profile: Profile }>();
</script>

<template>
  <header class="site-header">
    <h1>{{ profile.name }}</h1>
    <p class="tagline">{{ profile.tagline }}</p>

    <p class="contact">
      <a
        v-for="link in profile.links"
        :key="link.href"
        :href="link.href"
        :target="link.href.startsWith('mailto:') ? undefined : '_blank'"
        :rel="link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
        >{{ link.label }}</a
      >
    </p>

    <p class="intro">{{ profile.intro }}</p>
  </header>
</template>
