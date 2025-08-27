<script setup>
import { formatCurrency } from "@/helpers";
import { useAppointmentsStore } from "@/stores/appointments";
import Swal from "sweetalert2";

const appointments = useAppointmentsStore();

const props = defineProps({
  service: {
    type: Object,
    required: true,
  },
});

const handleServiceSelect = () => {
  const result = appointments.onServiceSelected(props.service);
  if (result === false) {
    Swal.fire({
      icon: "info",
      title: "Límite de servicios",
      text: "Solo puedes seleccionar dos servicios máximo por cita.",
      confirmButtonText: "Entendido",
      confirmButtonColor: "#3b82f6",
    });
  }
};
</script>

<template>
  <div
    class="relative p-5 bg-white rounded-lg cursor-pointer"
    :class="
      appointments.isServiceSelected(service._id)
        ? 'border-4 border-blue-500'
        : ''
    "
    @click="handleServiceSelect"
  >
    <span
      class="absolute items-center justify-center w-12 h-12 text-blue-600 bg-blue-100 rounded-full ex top-5 right-5"
      :class="appointments.isServiceSelected(service._id) ? 'flex' : 'hidden'"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
        class="size-6"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="m4.5 12.75 6 6 9-13.5"
        />
      </svg>
    </span>
    <div class="flex flex-col justify-center flex-1">
      <p class="text-2xl font-light">{{ service.name }}</p>
      <p class="text-4xl font-black text-blue-600">
        {{ formatCurrency(service.price) }}
      </p>
    </div>
  </div>
</template>
