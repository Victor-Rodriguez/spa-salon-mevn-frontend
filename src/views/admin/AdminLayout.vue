<script setup>
import { useUserStore } from "@/stores/user";

const user = useUserStore();
</script>

<template>
  <div class="flex justify-between">
    <div>
      <h1 class="text-2xl font-black text-white lg:text-6xl">Spa Salón</h1>
      <h2 class="mt-5 text-xl font-black text-white lg:text-2xl">
        Panel de Administración
      </h2>
    </div>

    <div class="flex flex-col space-y-5">
      <div class="flex items-center gap-2">
        <p class="text-right text-white">Hola: {{ user.getUserName }}</p>
        <button
          type="button"
          class="p-2 text-xs font-extrabold text-white uppercase bg-red-600 rounded-lg hover:bg-red-700"
          @click="user.logout"
        >
          Cerrar Sesión
        </button>
      </div>
    </div>
  </div>
  <main class="space-y-6">
    <RouterView />
  </main>
</template>
