<template>
  <div
    class="flex items-center justify-baseline border border-zinc-200 dark:border-zinc-700 bg-white hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 h-13.5 min-w-13.5 px-3 py-2 w-full rounded-full transition duration-200 ease-in-out"
  >
    <div class="flex items-center justify-center">
      <UIcon :name="item.icon" class="size-6.75" />
    </div>
    <div
      class="sidebar-item-text"
      :class="[openSideNav ? 'opacity-100 px-4' : 'opacity-0 w-0']"
    >
      {{ item.name }}
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from "vue";

interface SidebarItem {
  name: string;
  href: string;
  icon: string;
}

defineProps({
  openSideNav: { type: Boolean, required: true },
  item: { type: Object as PropType<SidebarItem>, required: true },
});
</script>

<style scoped>
@reference "@/index.css";

.sidebar-item-text {
  @apply font-semibold text-[14px] text-nowrap overflow-hidden transition ease-in-out duration-200;
}
</style>
