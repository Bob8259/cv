<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from "vue";
import { useI18n, type Locale } from "@/i18n";

const { locale, needsChoice, setLocale } = useI18n();
const dialog = ref<HTMLDialogElement | null>(null);

function sync() {
  const el = dialog.value;
  if (!el) return;
  if (needsChoice.value && !el.open) el.showModal();
  else if (!needsChoice.value && el.open) el.close();
}

function choose(next: Locale) {
  setLocale(next);
}

onMounted(sync);
watch(needsChoice, () => nextTick(sync));
</script>

<template>
  <dialog
    ref="dialog"
    class="lang-dialog"
    aria-labelledby="lang-dialog-title"
    @cancel.prevent="choose(locale)"
  >
    <h2 id="lang-dialog-title">Choose your language / 选择语言</h2>
    <p lang="en">You can change this at any time from the top bar.</p>
    <p lang="zh-CN">之后可以随时在顶部栏切换。</p>
    <div class="lang-options">
      <button type="button" :class="{ 'is-current': locale === 'en' }" @click="choose('en')">
        English
      </button>
      <button type="button" :class="{ 'is-current': locale === 'zh' }" @click="choose('zh')">
        中文
      </button>
    </div>
  </dialog>
</template>
