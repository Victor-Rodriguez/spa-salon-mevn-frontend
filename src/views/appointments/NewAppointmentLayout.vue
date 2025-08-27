<script setup>
import { onMounted } from "vue";
import { useRoute } from "vue-router";
import { useAppointmentsStore } from "@/stores/appointments";

const route = useRoute();
const appointments = useAppointmentsStore();

// Clear appointment data when navigating to new appointment
onMounted(() => {
  appointments.clearAppointmentData();
});
</script>

<template>
  <nav class="flex gap-3 my-5">
    <RouterLink
      :to="{ name: 'new-appointment' }"
      class="flex-1 p-3 font-extrabold text-center uppercase hover:bg-blue-600 hover:text-white"
      :class="
        route.name === 'new-appointment'
          ? 'bg-blue-500 text-white'
          : 'bg-white text-blue-500'
      "
    >
      Servicios
    </RouterLink>
    <RouterLink
      :to="{ name: 'appointment-details' }"
      class="flex-1 p-3 font-extrabold text-center uppercase hover:bg-blue-600 hover:text-white"
      :class="
        route.name === 'appointment-details'
          ? 'bg-blue-500 text-white'
          : 'bg-white text-blue-500'
      "
    >
      Cita y Resumen
    </RouterLink>
  </nav>
  <div class="space-y-5">
    <RouterView />
  </div>
</template>
