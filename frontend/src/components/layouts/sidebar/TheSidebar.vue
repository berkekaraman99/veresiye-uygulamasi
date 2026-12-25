<template>
  <aside
    v-if="width > 640"
    id="SideNav"
    :style="{ width: openSideNav ? '240px' : '70px' }"
  >
    <ul class="p-2">
      <RouterLink
        v-for="item in navigation"
        :key="item.name"
        :to="{ name: item.href }"
        as="li"
        class="flex my-2"
      >
        <SidebarItem :item="item" :open-side-nav="openSideNav" />
      </RouterLink>
    </ul>
  </aside>

  <div
    @click="handleNav"
    class="bg-black/50 backdrop-blur-lg bg-opacity-70 fixed z-50 w-full h-screen"
    :class="
      openSideNavOverlay
        ? 'animate__animated animate__fadeIn animate__faster'
        : 'hidden z-[-1]'
    "
  ></div>

  <aside
    id="SideNavOverlay"
    ref="sideNavOverlay"
    class="animate__animated"
    :class="[
      openSideNavOverlay ? 'animate__slideInLeft' : 'animate__slideOutLeft',
    ]"
  >
    <div class="flex items-center mx-4 mb-3 mt-5">
      <UButton
        icon="heroicons:bars-3"
        size="xl"
        variant="ghost"
        color="neutral"
        type="button"
        class="rounded-full"
        @click="handleNav"
      />
      <div class="mx-2"></div>
      <RouterLink :to="{ name: 'home' }" class="sidebar-brand"
        >Veresiye</RouterLink
      >
    </div>

    <ul class="mt-4 w-full px-3 pb-2 pt-1.75">
      <RouterLink
        v-for="item in navigation"
        :key="item.name"
        :to="{ name: item.href }"
        @click="
          () => {
            handleNav();
          }
        "
        as="li"
        class="sidebar-item group"
      >
        <SidebarItemOverlay :item="item" />
      </RouterLink>
    </ul>
  </aside>
</template>

<script setup lang="ts">
import { useTemplateRef, onMounted } from "vue";
import SidebarItem from "./SidebarItem.vue";
import SidebarItemOverlay from "./SidebarItemOverlay.vue";

const sideNavOverlay = useTemplateRef("sideNavOverlay");

defineProps({
  openSideNav: { type: Boolean, required: true },
  openSideNavOverlay: { type: Boolean, required: true },
  width: { type: Number, required: true },
});

const emit = defineEmits(["openSideNavOrOverlay"]);

const handleNav = () => {
  emit("openSideNavOrOverlay");
};

const navigation = [
  { name: "Ana Sayfa", href: "home", icon: "fluent:home-24-filled" },
  {
    name: "Dashboard",
    href: "dashboard",
    icon: "fluent:glance-horizontal-24-filled",
  },
  { name: "Müşteriler", href: "customers", icon: "fluent:people-24-filled" },
  {
    name: "Müşteri Oluştur",
    href: "create-customer",
    icon: "fluent:person-add-24-filled",
  },
  {
    name: "Dekont Oluştur",
    href: "create-receipt",
    icon: "fluent:document-add-24-filled",
  },
  { name: "Rapor", href: "report", icon: "fluent:document-multiple-24-filled" },
  { name: "Arama", href: "search-customer", icon: "fluent:search-24-filled" },
];

onMounted(() => {
  sideNavOverlay.value!.classList.add("hidden");
});
</script>

<style scoped>
@reference "@/index.css";

#SideNav {
  @apply fixed z-20 transition-all duration-200 ease-in-out top-16 bottom-0;
}

#SideNavOverlay {
  @apply h-full fixed z-50 overflow-y-auto scrollbar-thin scrollbar-thumb-transparent bg-zinc-100/80 dark:bg-zinc-900/80 border-r border-gray-200/10 w-60;
  --animate-duration: 0.25s;
}

.sidebar-item {
  @apply flex items-center rounded-full py-2 my-1.5 border border-zinc-200 dark:border-zinc-700 transition ease-in-out duration-200 font-medium bg-white hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 px-3;
}

.sidebar-item-link {
  @apply flex items-center rounded-lg border border-zinc-200 dark:border-zinc-800 my-1.5 font-medium transition ease-linear duration-200 hover:bg-(--secondary)/80 text-(--text-dark) dark:text-(--text-light) dark:hover:bg-(--secondary);
}

.sidebar-brand {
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
