<script setup>
import { onMounted, inject, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import authAPI from "@/api/authAPI";

const toast = inject("toast");
const route = useRoute();
const router = useRouter();

const { token } = route.params;

const validToken = ref(false);

onMounted(async () => {
  try {
    const { data } = await authAPI.validateResetToken(token);
    validToken.value = true;
  } catch (error) {
    toast.open({
      message: error.response.data.message,
      type: "error",
    });
  }
});

const handleSubmit = async ({ password }) => {
  try {
    const { data } = await authAPI.updatePassword(token, { password });
    toast.open({
      message: data.message,
      type: "success",
    });
    setTimeout(() => {
      router.push({ name: "login" });
    }, 3000);
  } catch (error) {
    toast.open({
      message: error.response.data.message,
      type: "error",
    });
  }
};
</script>

<template>
  <div v-if="validToken">
    <h1 class="text-6xl font-extrabold text-center text-white">
      Nueva Contraseña
    </h1>
    <p class="my-5 text-2xl text-center text-white">
      Establece tu nueva contraseña a continuación.
    </p>

    <!-- Formulario de nueva contraseña -->

    <FormKit
      id="newPasswordForm"
      type="form"
      :actions="false"
      incomplete-message="Por favor, completa el formulario"
      @submit="handleSubmit"
    >
      <FormKit
        type="password"
        label="Contraseña"
        name="password"
        placeholder="Tu contraseña - mínimo 8 caracteres"
        validation="required|length:8"
        :validation-messages="{
          required: 'La contraseña es obligatoria',
          length: 'La contraseña debe tener al menos 8 caracteres',
        }"
      />

      <FormKit type="submit">Establecer Nueva Contraseña</FormKit>
    </FormKit>
  </div>

  <p v-else class="text-2xl font-black text-center text-white">
    El enlace para restablecer la contraseña no es válido o ha expirado.
  </p>
</template>
