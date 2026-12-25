<template>
  <header class="navbar">
    <nav class="inner-navbar">
      <div class="relative flex h-16 items-center justify-between">
        <div class="flex items-center">
          <UButton
            icon="heroicons:bars-3"
            size="xl"
            variant="ghost"
            color="neutral"
            type="button"
            class="rounded-full"
            @click="emit('openSideNav')"
          />
          <div class="ms-3 me-2">
            <RouterLink :to="{ name: 'home' }" class="navbar-brand"
              >Veresiye</RouterLink
            >
          </div>
        </div>
        <div class="mx-2 space-x-2 flex">
          <DarkMode />
          <UButton
            v-if="isLoggedIn"
            icon="fluent:arrow-exit-16-filled"
            variant="ghost"
            color="error"
            size="lg"
            class="rounded-full"
            @click="logout"
            >Çıkış Yap</UButton
          >
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import DarkMode from "@/components/shared/DarkModeButton.vue";
import { useAppToast } from "@/composables/useAppToast";
import { useAuthStore } from "@/stores/auth";
import { getErrorMessage } from "@/utils/error";
import { storeToRefs } from "pinia";

const emit = defineEmits(["openSideNav"]);
const { toastError } = useAppToast();
const authStore = useAuthStore();
const { isLoggedIn } = storeToRefs(authStore);

const logout = async () => {
  try {
    authStore.logout();
  } catch (e) {
    toastError({
      title: getErrorMessage(e, "Çıkış yapılırken bir hata oluştu."),
    });
  }
};
</script>

<style scoped>
@reference "@/index.css";

.navbar {
  @apply z-20 fixed top-0 left-0 right-0 h-16;
}

.inner-navbar {
  @apply px-2 sm:px-3.5 bg-transparent backdrop-blur-lg;
}

.navbar-brand {
  @apply flex shrink-0 items-center font-semibold text-xl;
  background: linear-gradient(
    90deg,
    var(--gradient-left) 0%,
    var(--gradient-middle) 50%,
    var(--gradient-right) 100%
  );
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
</style>
