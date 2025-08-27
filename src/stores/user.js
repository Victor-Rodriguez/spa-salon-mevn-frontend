import { ref, onMounted, computed } from "vue";
import { defineStore } from "pinia";
import { useRouter } from "vue-router";
import authAPI from "@/api/authAPI";
import appointmentAPI from "@/api/appointmentAPI";

export const useUserStore = defineStore("user", () => {
  const router = useRouter();
  const user = ref({});
  const userAppointments = ref([]);
  const loading = ref(true);

  // Obtener información del usuario al cargar el store
  onMounted(async () => {
    try {
      const { data } = await authAPI.auth();
      user.value = data;
      await getUserAppointments();
    } catch (error) {
      console.log(error);
    } finally {
      loading.value = false;
    }
  });

  async function getUserAppointments() {
    const { data } = await appointmentAPI.getUserAppointments(user.value._id);
    userAppointments.value = data;
  }

  function logout() {
    localStorage.removeItem("AUTH_TOKEN");
    user.value = {};
    router.push({ name: "login" });
  }

  const getUserName = computed(() => {
    return user.value?.name ? user.value?.name : "";
  });

  const noAppointments = computed(() => {
    return userAppointments.value.length === 0;
  });

  return {
    user,
    userAppointments,
    getUserAppointments,
    loading,
    logout,
    noAppointments,
    getUserName,
  };
});
