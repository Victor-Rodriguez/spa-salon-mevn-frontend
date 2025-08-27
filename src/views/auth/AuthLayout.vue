<script setup>
import { useRoute } from "vue-router";

const route = useRoute();

const authRoutes = [
  {
    name: "register",
    text: "Crear una Cuenta",
  },
  {
    name: "login",
    text: "Iniciar Sesión",
  },
  {
    name: "forgot-password",
    text: "Olvidé mi Contraseña",
  },
];
</script>

<template>
  <div class="mx-auto mt-20 lg:w-3/5">
    <RouterView />

    <nav
      class="flex flex-col items-center mt-10 space-y-5 lg:flex-row lg:justify-between lg:space-y-0"
    >
      <RouterLink
        v-for="authRoute in authRoutes"
        :key="authRoute.name"
        :to="{ name: authRoute.name }"
        class="font-bold text-white uppercase"
        :class="{ hidden: route.name === authRoute.name }"
      >
        {{ authRoute.text }}
      </RouterLink>
    </nav>
  </div>
</template>
