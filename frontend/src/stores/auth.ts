import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { instance } from "@/utils/network_manager";

export const useAuthStore = defineStore("auth", () => {
  const token = ref<string | null>(sessionStorage.getItem("token"));
  const isLoggedIn = computed(() => !!token.value);
  // null = henüz sunucuya sorulmadı, true/false = parola belirlenmiş mi
  const isConfigured = ref<boolean | null>(null);

  const saveToken = (value: string) => {
    token.value = value;
    sessionStorage.setItem("token", value);
  };

  const checkStatus = async () => {
    const { data } = await instance.get<{ configured: boolean }>(
      "/auth/status",
    );
    isConfigured.value = data.configured;
  };

  const login = async (password: string) => {
    const { data } = await instance.post<{ token: string }>("/auth/login", {
      password,
    });
    saveToken(data.token);
  };

  // İlk kurulumda parola belirler ve oturumu açar
  const setup = async (password: string) => {
    const { data } = await instance.post<{ token: string }>("/auth/setup", {
      password,
    });
    isConfigured.value = true;
    saveToken(data.token);
  };

  const logout = () => {
    token.value = null;
    sessionStorage.removeItem("token");
    location.reload();
  };

  return {
    token,
    isLoggedIn,
    isConfigured,
    checkStatus,
    login,
    setup,
    logout,
  };
});
