<script setup lang="ts">
import { RouterView, useRoute } from "vue-router";
import MainLayout from "@/components/layouts/MainLayout.vue";
import BlankLayout from "./components/layouts/BlankLayout.vue";
import { computed } from "vue";

const route = useRoute();
const layout = computed(() =>
  route.meta.layout === "blank" ? BlankLayout : MainLayout,
);
</script>

<template>
  <UApp>
    <component :is="layout">
      <RouterView v-slot="{ Component, route }">
        <Transition name="routeAnimation" mode="out-in">
          <component :is="Component" :key="route.path" />
        </Transition>
      </RouterView>
    </component>
  </UApp>
</template>
