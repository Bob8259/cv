<script setup lang="ts">
import { nextTick, watch } from "vue";
import { useI18n } from "@/i18n";
import { useSectionHash } from "@/composables/useSectionHash";
import { useHashRoute } from "@/composables/useHashRoute";
import SiteNav from "@/components/SiteNav.vue";
import LanguageDialog from "@/components/LanguageDialog.vue";
import ProfileHeader from "@/components/ProfileHeader.vue";
import CvSection from "@/components/CvSection.vue";
import SkillsSection from "@/components/SkillsSection.vue";
import SecurityPage from "@/components/SecurityPage.vue";

const { cv } = useI18n();
const { route } = useHashRoute();
useSectionHash();

watch(route, async () => {
  await nextTick();
  window.scrollTo(0, 0);
});
</script>

<template>
  <template v-if="route === 'security'">
    <SecurityPage />
  </template>

  <template v-else>
    <SiteNav :name="cv.profile.name" :sections="cv.sections" />
    <div id="top" class="page">
      <ProfileHeader :profile="cv.profile" />

      <main class="content">
        <template v-for="section in cv.sections" :key="section.id">
          <SkillsSection v-if="section.kind === 'skills'" :section="section" :skills="cv.skills" />
          <CvSection v-else :section="section" />
        </template>
      </main>
    </div>
  </template>

  <LanguageDialog />
</template>
