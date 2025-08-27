<script setup>
import { ref } from "vue";
import VueTailwindDatepicker from "vue-tailwind-datepicker";
import SelectedService from "@/components/SelectedService.vue";
import { formatCurrency } from "@/helpers";
import { useAppointmentsStore } from "@/stores/appointments";

const appointments = useAppointmentsStore();

const formatter = ref({
  date: "DD/MM/YYYY",
  month: "MMM",
});

const disableDate = (date) => {
  const today = new Date();
  // Disable dates before today, more than one month in the future, and weekends
  return (
    date < today ||
    date.getMonth() > today.getMonth() + 1 ||
    [0, 6].includes(date.getDay())
  );
};
</script>

<template>
  <h2 class="text-4xl font-extrabold text-white">Detalles Cita</h2>
  <p class="mt-5 text-lg text-white">
    Verifica la información de tu cita antes de confirmar
  </p>
  <h3 class="text-3xl font-extrabold text-white">Servicios</h3>

  <p
    v-if="appointments.noServicesSelected"
    class="mt-5 text-lg text-center text-white"
  >
    No has seleccionado ningún servicio
  </p>

  <div class="grid gap-5 mt-5" v-else>
    <SelectedService
      v-for="service in appointments.services"
      :key="service._id"
      :service="service"
    />
    <p class="text-2xl text-right text-white">
      Total a pagar:
      <span class="font-black">
        {{ formatCurrency(appointments.totalAmount) }}
      </span>
    </p>
  </div>

  <div class="space-y-8" v-if="!appointments.noServicesSelected">
    <h3 class="text-3xl font-extrabold text-white">Fecha y Hora</h3>
    <div class="items-start gap-5 lg:flex">
      <div class="flex justify-center w-full bg-white rounded-lg lg:w-96">
        <VueTailwindDatepicker
          :disable-date="disableDate"
          i18n="es-mx"
          as-single
          no-input
          :formatter="formatter"
          v-model="appointments.date"
        />
      </div>
      <div
        v-if="appointments.isDateSelected"
        class="grid flex-1 grid-cols-1 gap-5 mt-10 xl:grid-cols-3 lg:mt-0"
      >
        <button
          v-for="hour in appointments.hours"
          :key="hour"
          class="block p-3 text-xl font-black text-blue-500 rounded-lg disabled:opacity-10"
          :class="
            appointments.time === hour ? 'bg-blue-500 text-white' : 'bg-white'
          "
          @click="appointments.time = hour"
          :disabled="appointments.disableTime(hour) ? true : false"
        >
          {{ hour }}
        </button>
      </div>
    </div>

    <div v-if="appointments.isValidReservation" class="flex justify-end">
      <button
        type="button"
        class="w-full p-3 font-black text-white uppercase bg-blue-500 rounded-lg md:w-auto"
        @click="appointments.saveAppointment"
      >
        Confirmar Cita
      </button>
    </div>
  </div>
</template>
