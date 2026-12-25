<script setup lang="ts">
import { useDark, useToggle } from "@vueuse/core";
import { computed } from "vue";

const isDark = useDark();
const toggleDark = useToggle(isDark);

const themeText = computed(() => {
  return isDark.value ? "Koyu Tema" : "Açık Tema";
});
</script>

<template>
  <UButton
    :icon="
      isDark
        ? 'fluent:weather-moon-24-filled'
        : 'fluent:weather-sunny-24-filled'
    "
    :ui="{
      leadingIcon: isDark ? 'text-purple-700' : 'text-orange-400',
      base: 'bg-white dark:bg-zinc-800',
    }"
    variant="subtle"
    color="neutral"
    :label="themeText"
    @click="toggleDark()"
    type="button"
    size="lg"
    class="rounded-full"
  >
  </UButton>
</template>

<style scoped>
@reference "@/index.css";

.theme-change-btn {
  @apply p-2 transition ease-linear duration-200 rounded-lg cursor-pointer border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800;
}
</style>
