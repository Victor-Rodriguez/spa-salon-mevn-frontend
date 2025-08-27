<script setup>
import { formatCurrency } from "@/helpers";
import { displayDate } from "@/helpers/date";
import { useAppointmentsStore } from "@/stores/appointments";
import Swal from "sweetalert2";

const appointments = useAppointmentsStore();

defineProps({
  appointment: {
    type: Object,
    required: true,
  },
});

// Function to ask for confirmation before canceling
const confirmCancel = (id) => {
  Swal.fire({
    title: "¿Estás seguro?",
    text: "Una vez cancelada, no podrás recuperar esta cita.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3b82f6",
    cancelButtonColor: "#ff7674",
    confirmButtonText: "Sí, cancelar",
    cancelButtonText: "No, mantener",
  }).then((result) => {
    if (result.isConfirmed) {
      appointments.cancelAppointment(id);
    }
  });
};
</script>

<template>
  <div class="p-5 space-y-3 bg-white rounded-lg">
    <p class="font-black text-gray-500">
      Fecha:
      <span class="font-light">{{ displayDate(appointment.date) }}</span> Hora:
      <span class="font-light">{{ appointment.time }} Horas</span>
    </p>

    <p class="text-lg font-black">Servicios Solicitados</p>
    <div v-for="service in appointment.services" :key="service.id">
      <p>{{ service.name }}</p>
      <p class="text-2xl font-black text-blue-500">
        {{ formatCurrency(service.price) }}
      </p>
    </div>

    <p class="text-2xl font-black text-right">
      Total a Pagar:
      <span class="text-blue-600">{{
        formatCurrency(appointment.totalAmount)
      }}</span>
    </p>

    <div class="flex items-center gap-2">
      <RouterLink
        :to="{ name: 'edit-appointment', params: { id: appointment._id } }"
        class="flex-1 p-3 text-sm font-black text-white uppercase rounded-lg bg-slate-600 md:flex-none"
      >
        Editar Cita
      </RouterLink>
      <button
        class="flex-1 p-3 text-sm font-black text-white uppercase bg-red-600 rounded-lg md:flex-none"
        @click="confirmCancel(appointment._id)"
      >
        Cancelar Cita
      </button>
    </div>
  </div>
</template>
