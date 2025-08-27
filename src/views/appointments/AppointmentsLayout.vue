<script setup>
import { useUserStore } from "@/stores/user";

const user = useUserStore();
</script>

<template>
  <div class="flex justify-between">
    <h1 class="text-2xl font-black text-white lg:text-6xl">Spa Salón</h1>

    <div class="flex flex-col space-y-5">
      <div class="flex items-center gap-2">
        <p class="text-right text-white">Hola: {{ user.getUserName }}</p>
        <button
          type="button"
          class="p-2 text-xs font-extrabold text-white uppercase bg-red-600 rounded-lg hover:bg-red-700"
          @click="user.logout"
        >
          Cerrar sesión
        </button>
      </div>
      <nav class="flex items-center justify-end gap-2">
        <RouterLink
          :to="{ name: 'my-appointments' }"
          class="p-3 text-xs font-black text-gray-200 uppercase rounded-lg"
        >
          Mis Citas
        </RouterLink>
        <RouterLink :to="{ name: 'new-appointment' }">
          <button
            class="p-3 text-xs font-black text-gray-200 uppercase bg-blue-700 rounded-lg"
          >
            Nueva Cita
          </button>
        </RouterLink>
      </nav>
    </div>
  </div>

  <main>
    <RouterView />
  </main>
</template>
