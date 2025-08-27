<script setup>
import { onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import appointmentAPI from "@/api/appointmentAPI";
import { useAppointmentsStore } from "@/stores/appointments";

const appointments = useAppointmentsStore();
const route = useRoute();
const router = useRouter();

const { id } = route.params;

onMounted(async () => {
  try {
    const { data } = await appointmentAPI.getById(id);
    appointments.setSelectedAppointment(data);
  } catch (error) {
    router.push({ name: "my-appointments" });
  }
});
</script>

<template>
  <nav class="flex gap-3 my-5">
    <RouterLink
      :to="{ name: 'edit-appointment' }"
      class="flex-1 p-3 font-extrabold text-center uppercase hover:bg-blue-600 hover:text-white"
      :class="
        route.name === 'edit-appointment'
          ? 'bg-blue-500 text-white'
          : 'bg-white text-blue-500'
      "
    >
      Servicios
    </RouterLink>
    <RouterLink
      :to="{ name: 'edit-appointment-details' }"
      class="flex-1 p-3 font-extrabold text-center uppercase hover:bg-blue-600 hover:text-white"
      :class="
        route.name === 'edit-appointment-details'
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
