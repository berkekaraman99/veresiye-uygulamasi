<template>
  <div class="grid grid-cols-12">
    <div
      class="col-span-12 sm:col-start-2 sm:col-span-10 md:col-start-2 md:col-span-10 lg:col-start-2 lg:col-span-10"
    >
      <div class="flex items-center justify-center">
        <PageHeader :heading-text="heading" />
      </div>

      <DarkMode class="fixed top-5 right-5" />

      <the-loading v-if="auth.isConfigured === null" />

      <div
        v-else
        class="bg-white border-2 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 p-6 rounded-xl"
      >
        <p
          v-if="isSetup"
          class="mx-4 mb-4 text-sm text-zinc-600 dark:text-zinc-300"
        >
          İlk kullanım için bir parola belirleyin. Uygulamayı her açtığınızda bu
          parolayı gireceksiniz.
        </p>

        <UForm
          :schema="schema"
          :state="state"
          @submit="submit"
          class="space-y-6 mx-4"
        >
          <UFormField name="password">
            <UInput
              class="w-full"
              color="neutral"
              variant="subtle"
              :ui="{ base: 'h-12 text-lg' }"
              :placeholder="isSetup ? 'Yeni parola' : 'Şifre'"
              v-model="state.password"
              type="password"
              icon="fluent:key-16-filled"
            />
          </UFormField>

          <UFormField v-if="isSetup" name="confirm">
            <UInput
              class="w-full"
              color="neutral"
              :ui="{ base: 'h-12 text-lg' }"
              placeholder="Parolayı tekrar girin"
              v-model="state.confirm"
              type="password"
            />
          </UFormField>

          <div class="flex items-center justify-center">
            <UButton
              class="px-4 py-3 font-bold gradient-button"
              color="neutral"
              variant="soft"
              icon="fluent:arrow-exit-16-filled"
              :disabled="loading"
              type="submit"
              :loading="loading"
            >
              {{ isSetup ? "Parolayı Kaydet" : "Giriş Yap" }}
            </UButton>
          </div>
        </UForm>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "@/stores/auth";
import { getErrorMessage } from "@/utils/error";
import { computed, onMounted, ref } from "vue";
import { useAppToast } from "@/composables/useAppToast";
import { useRouter } from "vue-router";
import { object, ref as yupRef, string } from "yup";
import DarkMode from "@/components/shared/DarkModeButton.vue";

const router = useRouter();
const auth = useAuthStore();
const { toastError } = useAppToast();

const isSetup = computed(() => auth.isConfigured === false);
const heading = computed(() =>
  isSetup.value ? "İlk Kurulum" : "Kullanıcı Girişi",
);

const loginSchema = object({
  password: string().required("Şifre gereklidir."),
});

const setupSchema = object({
  password: string()
    .min(8, "Parola en az 8 karakter olmalı")
    .max(72, "Parola en fazla 72 karakter olabilir")
    .required("Parola gereklidir."),
  confirm: string()
    .oneOf([yupRef("password")], "Parolalar eşleşmiyor")
    .required("Parolayı tekrar girin."),
});

const schema = computed(() => (isSetup.value ? setupSchema : loginSchema));

const state = ref<{ password?: string; confirm?: string }>({});
const loading = ref(false);

onMounted(async () => {
  try {
    await auth.checkStatus();
  } catch (e) {
    toastError({ title: getErrorMessage(e, "Sunucuya ulaşılamadı") });
  }
});

const submit = async () => {
  try {
    loading.value = true;
    if (isSetup.value) await auth.setup(state.value.password ?? "");
    else await auth.login(state.value.password ?? "");
    router.push("/");
  } catch (e) {
    toastError({ title: getErrorMessage(e, "İşlem tamamlanamadı") });
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped></style>
