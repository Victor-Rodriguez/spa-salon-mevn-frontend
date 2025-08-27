import { ref, onMounted } from "vue";
import { defineStore } from "pinia";
import servicesAPI from "@/api/servicesAPI";

export const useServicesStore = defineStore("services", () => {
  const services = ref([]);

  // List all Services at load the component
  onMounted(async () => {
    try {
      const { data } = await servicesAPI.all();
      services.value = data;
    } catch (error) {
      console.log("Error loading services:", error);
    }
  });

  return { services };
});
