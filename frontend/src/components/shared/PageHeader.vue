<template>
  <h1 class="page-heading">{{ props.headingText }}</h1>
</template>

<script setup lang="ts">
const props = defineProps({
  headingText: {
    type: String,
    default: "",
  },
});
</script>

<style scoped>
@reference "@/index.css";

.page-heading {
  @apply font-semibold text-4xl mb-8 text-center inline-block bg-zinc-50 dark:bg-zinc-800  px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700;
}
</style>
