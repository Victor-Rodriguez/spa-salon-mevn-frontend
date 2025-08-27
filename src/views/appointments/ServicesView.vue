<script setup>
import ServiceItem from "@/components/ServiceItem.vue";
import { useServicesStore } from "@/stores/services";

const store = useServicesStore();
</script>

<template>
  <div>
    <h2 class="text-4xl font-extrabold text-white">Servicios</h2>
    <p class="mt-5 text-lg text-white">
      Elije uno de los servicios disponibles para tu cita
    </p>
    <div class="grid grid-cols-2 gap-5 mt-5">
      <ServiceItem
        v-for="service in store.services"
        :key="service._id"
        :service="service"
      />
    </div>
  </div>
</template>
