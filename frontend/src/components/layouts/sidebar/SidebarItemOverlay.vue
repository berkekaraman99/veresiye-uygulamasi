<template>
  <div
    class="my-1 flex h-11 w-11 flex-none items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 group-hover:bg-white dark:group-hover:bg-zinc-900"
  >
    <UIcon
      :name="item.icon"
      class="h-6 w-6 size-6 text-gray-600 dark:text-gray-200"
      aria-hidden="true"
    />
  </div>
  <div class="font-semibold text-[14px] ms-4">{{ item.name }}</div>
</template>

<script setup lang="ts">
import type { PropType } from "vue";

interface SidebarItem {
  name: string;
  href: string;
  icon: string;
}

defineProps({
  item: { type: Object as PropType<SidebarItem>, required: true },
});
</script>

<style scoped></style>
