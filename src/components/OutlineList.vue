<script setup lang="ts">
import type { OutlineNode } from "@/utils/outline";

defineProps<{ nodes: OutlineNode[]; activeId: string }>();
defineEmits<{ navigate: [id: string] }>();

/** A section is also highlighted while one of its entries is active. */
function isActive(node: OutlineNode, activeId: string): boolean {
  return node.id === activeId || !!node.children?.some((child) => child.id === activeId);
}
</script>

<template>
  <ul>
    <li v-for="node in nodes" :key="node.id">
      <a
        :href="`#${node.id}`"
        :class="{ 'is-active': isActive(node, activeId) }"
        :aria-current="node.id === activeId ? 'location' : undefined"
        @click="$emit('navigate', node.id)"
      >
        {{ node.label }}
      </a>
      <OutlineList
        v-if="node.children?.length"
        :nodes="node.children"
        :active-id="activeId"
        @navigate="$emit('navigate', $event)"
      />
    </li>
  </ul>
</template>
