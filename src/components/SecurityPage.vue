<script setup lang="ts">
import { computed, onBeforeUnmount, watchEffect } from "vue";
import { useI18n } from "@/i18n";
import { securityContent } from "@/data/security";

const { locale, t, toggleLocale } = useI18n();
const content = computed(() => securityContent[locale.value]);

watchEffect(() => {
  document.title = content.value.documentTitle;
});

onBeforeUnmount(() => {
  document.title = t("documentTitle");
});
</script>

<template>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="topbar-name" href="#top">{{ content.back }}</a>

      <div class="topbar-actions">
        <button
          class="topbar-lang"
          type="button"
          :aria-label="t('switchLanguage')"
          @click="toggleLocale"
        >
          {{ t("switchLanguageShort") }}
        </button>
      </div>
    </div>
  </header>

  <main id="top" class="page security-page">
    <header class="security-header">
      <h1>{{ content.title }}</h1>
      <p class="security-meta">{{ content.meta }}</p>
    </header>

    <p class="security-intro">{{ content.intro }}</p>

    <section v-for="(section, si) in content.sections" :key="si" class="security-section">
      <h2>{{ section.heading }}</h2>
      <p v-for="(p, pi) in section.paragraphs ?? []" :key="`p${pi}`" v-html="p"></p>
      <ul v-if="section.bullets">
        <li v-for="(item, bi) in section.bullets" :key="`b${bi}`" v-html="item"></li>
      </ul>

      <template v-for="(sub, subi) in section.subsections ?? []" :key="`s${subi}`">
        <h3>{{ sub.heading }}</h3>
        <p v-for="(p, pi) in sub.paragraphs ?? []" :key="`sp${pi}`" v-html="p"></p>
        <ul v-if="sub.bullets">
          <li v-for="(item, bi) in sub.bullets" :key="`sb${bi}`" v-html="item"></li>
        </ul>
      </template>
    </section>

    <p class="security-footer">
      <a href="#top">{{ content.back }}</a>
    </p>
  </main>
</template>

<style scoped>
.security-page {
  padding-top: 36px;
}

.security-header h1 {
  margin: 0;
  font-size: 1.65rem;
  font-weight: 650;
  line-height: 1.3;
  letter-spacing: -0.01em;
}

.security-meta {
  margin: 0.35rem 0 0;
  color: var(--muted);
  font-size: 0.95rem;
}

.security-intro {
  margin: 1.4rem 0 0;
  max-width: 68ch;
}

.security-section {
  margin-top: 2.4rem;
}

.security-section h2 {
  margin: 0 0 0.7rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border);
  font-size: 1.15rem;
  font-weight: 650;
}

.security-section h3 {
  margin: 1.4rem 0 0.4rem;
  font-size: 1rem;
  font-weight: 600;
}

.security-section p {
  margin: 0.5rem 0 0;
}

.security-section ul {
  margin: 0.5rem 0 0;
  padding-left: 1.25rem;
}

.security-section li {
  margin-top: 0.4rem;
}

.security-section li:first-child {
  margin-top: 0;
}

.security-section li::marker {
  color: var(--muted);
}

.security-section :deep(code) {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.9em;
}

.security-footer {
  margin: 2.4rem 0 0;
  padding-top: 1.1rem;
  border-top: 1px solid var(--border);
}
</style>
