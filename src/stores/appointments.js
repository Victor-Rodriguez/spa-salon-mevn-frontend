import { ref, computed, onMounted, inject, watch } from "vue";
import { defineStore } from "pinia";
import { useRouter } from "vue-router";
import appointmentAPI from "@/api/appointmentAPI";
import { convertToISO, convertToDDMMYYYY } from "@/helpers/date";
import { useUserStore } from "@/stores/user";

export const useAppointmentsStore = defineStore("appointments", () => {
  const appointmentId = ref("");
  const services = ref([]);
  const date = ref("");
  const time = ref("");
  const hours = ref([]);
  const appointmentsByDate = ref([]);

  const toast = inject("toast");
  const router = useRouter();
  const user = useUserStore();

  onMounted(() => {
    const startHour = 9;
    const endHour = 17;
    for (let hour = startHour; hour <= endHour; hour++) {
      hours.value.push(`${hour}:00`);
    }
  });

  watch(date, async () => {
    time.value = "";
    if (date.value === "") return; // Si no hay fecha seleccionada, salir de la función
    //Obtenemos las citas que ya existen en la fecha seleccionada
    const { data } = await appointmentAPI.getByDate(date.value);

    console.log(data);

    if (appointmentId.value) {
      appointmentsByDate.value = data.filter(
        (appointment) => appointment._id !== appointmentId.value
      );
      time.value = data.filter(
        (appointment) => appointment._id === appointmentId.value
      )[0].time;
    } else {
      appointmentsByDate.value = data;
    }
  });

  // Function to load appointment data
  function setSelectedAppointment(appointment) {
    services.value = appointment.services;
    date.value = convertToDDMMYYYY(appointment.date);
    time.value = appointment.time;
    appointmentId.value = appointment._id; // Store appointment ID
  }

  // Function for duplicating services
  function onServiceSelected(service) {
    if (
      services.value.some(
        (selectedService) => selectedService._id === service._id
      )
    ) {
      services.value = services.value.filter(
        (selectedService) => selectedService._id !== service._id
      );
      return true;
    } else {
      if (services.value.length === 2) {
        return false;
      }
      services.value.push(service);
      return true;
    }
  }

  async function saveAppointment() {
    const appointment = {
      services: services.value.map((service) => service._id),
      date: convertToISO(date.value),
      time: time.value,
      totalAmount: totalAmount.value,
    };

    if (appointmentId.value) {
      // Update existing appointment
      try {
        const { data } = await appointmentAPI.update(
          appointmentId.value,
          appointment
        );
        toast.open({ message: data.message, type: "success" });
      } catch (error) {
        console.error("Error al actualizar cita:", error);
      }
    } else {
      // Create a new appointment
      try {
        const { data } = await appointmentAPI.create(appointment);
        toast.open({ message: data.message, type: "success" });
      } catch (error) {
        console.error("Error al agendar cita:", error);
      }
    }
    clearAppointmentData();
    user.getUserAppointments(); // Refresh user's appointments
    router.push({ name: "my-appointments" });
  }

  // Clear form after successful appointment creation
  function clearAppointmentData() {
    appointmentId.value = "";
    services.value = [];
    date.value = "";
    time.value = "";
  }

  async function cancelAppointment(id) {
    try {
      const { data } = await appointmentAPI.delete(id);
      toast.open({ message: data.message, type: "success" });
      user.getUserAppointments(); // Refresh user's appointments
    } catch (error) {
      toast.open({ message: error.response.data.message, type: "error" });
    }
  }

  const isServiceSelected = computed(() => {
    return (id) => services.value.some((service) => service._id === id);
  });

  const noServicesSelected = computed(() => {
    return services.value.length === 0;
  });

  const totalAmount = computed(() => {
    return services.value.reduce((total, service) => total + service.price, 0);
  });

  const isValidReservation = computed(() => {
    return services.value.length > 0 && date.value !== "" && time.value !== "";
  });

  const isDateSelected = computed(() => {
    return date.value ? true : false;
  });

  const disableTime = computed(() => {
    return (hour) => {
      return appointmentsByDate.value.find(
        (appointment) => appointment.time === hour
      );
    };
  });

  return {
    services,
    date,
    hours,
    time,
    setSelectedAppointment,
    onServiceSelected,
    saveAppointment,
    clearAppointmentData,
    cancelAppointment,
    isServiceSelected,
    noServicesSelected,
    isValidReservation,
    isDateSelected,
    totalAmount,
    disableTime,
  };
});
