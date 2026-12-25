<template>
  <div class="text-sm font-semibold">{{ customer.customer_name }}</div>
  <UDropdownMenu
    arrow
    :content="{
      align: 'end',
      side: 'bottom',
      sideOffset: 8,
    }"
    :items="menuItems(customer)"
    :ui="{
      content: 'w-48 bg-slate-50/50 dark:bg-slate-950/50 backdrop-blur-md',
    }"
  >
    <UButton
      class="gradient-button"
      icon="fluent:chevron-down-32-filled"
      color="neutral"
      variant="outline"
    />
  </UDropdownMenu>
</template>

<script setup lang="ts">
import type { SearchedCustomer } from "@/models/customer_model";
import type { DropdownMenuItem } from "@nuxt/ui";
import type { PropType } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

defineProps({
  customer: { type: Object as PropType<SearchedCustomer>, required: true },
});

const emits = defineEmits(["ask"]);

const menuItems = (customer: SearchedCustomer): DropdownMenuItem[][] => [
  [
    {
      label: "Müşteri Bilgileri",
      icon: "fluent:person-32-regular",
      onSelect: () =>
        router.push({
          name: "customer",
          params: { customer_id: customer.customer_id },
        }),
    },
    {
      label: "Müşteri Güncelle",
      icon: "fluent:edit-32-filled",
      onSelect: () =>
        router.push({
          name: "edit-customer",
          params: { customer_id: customer.customer_id },
        }),
    },
  ],
  [
    {
      label: "Müşteriyi Sil",
      color: "error",
      icon: "fluent:person-subtract-24-regular",
      onSelect: () => emits("ask", customer),
    },
  ],
];
</script>

<style scoped></style>
