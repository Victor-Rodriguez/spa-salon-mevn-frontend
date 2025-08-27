<script setup>
import Appointment from "@/components/Appointment.vue";
import Spinner from "@/components/Spinner.vue";
import { useUserStore } from "@/stores/user";

const user = useUserStore();
</script>

<template>
  <h2 class="text-4xl font-extrabold text-white">Mis Citas</h2>
  <p class="mt-5 text-lg text-white">
    Aquí puedes ver y gestionar todas tus citas programadas.
  </p>

  <div v-if="user.loading" class="flex items-center justify-center mt-10">
    <Spinner />
  </div>

  <div v-else>
    <p v-if="user.noAppointments" class="mt-5 text-2xl text-center text-white">
      No tienes citas programadas.
    </p>

    <div class="grid grid-cols-1 gap-5 mt-10">
      <Appointment
        v-for="appointment in user.userAppointments"
        :key="appointment._id"
        :appointment="appointment"
      />
    </div>
  </div>
</template>
