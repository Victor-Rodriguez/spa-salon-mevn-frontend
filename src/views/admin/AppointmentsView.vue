<script setup>
import AdminAppointment from "@/components/AdminAppointment.vue";
import Spinner from "@/components/Spinner.vue";
import { useUserStore } from "@/stores/user";

const user = useUserStore();
</script>

<template>
  <p class="mt-5 text-lg text-white">Administra tus próximas citas</p>

  <div v-if="user.loading" class="flex items-center justify-center mt-10">
    <Spinner />
  </div>

  <div v-else>
    <p v-if="user.noAppointments" class="mt-5 text-2xl text-center text-white">
      No tienes citas próximas.
    </p>

    <div v-else class="grid grid-cols-1 gap-5 mt-10">
      <AdminAppointment
        v-for="appointment in user.userAppointments"
        :key="appointment._id"
        :appointment="appointment"
      />
    </div>
  </div>
</template>
