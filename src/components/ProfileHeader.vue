<script setup lang="ts">
import type { Profile } from "@/data/cv";

defineProps<{ profile: Profile }>();
</script>

<template>
  <header class="site-header">
    <div class="header-row">
      <img
        v-if="profile.photo"
        class="avatar"
        :src="profile.photo"
        :alt="profile.name"
        width="400"
        height="400"
      />
      <div class="header-main">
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
      </div>
    </div>

    <p class="intro">{{ profile.intro }}</p>
  </header>
</template>
