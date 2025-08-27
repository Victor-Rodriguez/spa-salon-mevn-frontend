<script setup>
import { onMounted, inject } from "vue";
import { useRoute, useRouter } from "vue-router";
import authAPI from "@/api/authAPI";

const toast = inject("toast");
const route = useRoute();
const router = useRouter();
const { token } = route.params; // Recuperar token de la URL

// Confirmar cuenta cuando el componente se monte
onMounted(async () => {
  try {
    const { data } = await authAPI.verifyAccount(token);
    toast.open({ message: data.message, type: "success" });
    // Redirigiendo al login
    setTimeout(() => {
      router.push({ name: "login" });
    }, 5000);
  } catch (error) {
    toast.open({ message: error.response.data.message, type: "error" });
  }
});
</script>

<template>
  <h1 class="text-6xl font-extrabold text-center text-white">
    Verificación de Cuenta
  </h1>
</template>
