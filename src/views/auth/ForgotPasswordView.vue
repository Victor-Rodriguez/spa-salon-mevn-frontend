<script setup>
import { inject } from "vue";
import { reset } from "@formkit/core";
import authAPI from "@/api/authAPI";

const toast = inject("toast");

const handleSubmit = async ({ email }) => {
  try {
    const { data } = await authAPI.forgotPassword({ email });
    toast.open({ message: data.message, type: "success" });
    reset("forgotPasswordForm");
  } catch (error) {
    toast.open({
      message: error.response.data.message,
      type: "error",
    });
  }
};
</script>

<template>
  <h1 class="text-6xl font-extrabold text-center text-white">
    Olvidé mi contraseña
  </h1>
  <p class="my-5 text-2xl text-center text-white">
    Recupera tu contraseña ingresando tu correo electrónico.
  </p>

  <!-- Formulario de recuperación de contraseña -->

  <FormKit
    id="forgotPasswordForm"
    type="form"
    :actions="false"
    incomplete-message="Por favor, completa el formulario"
    @submit="handleSubmit"
  >
    <FormKit
      type="email"
      label="Correo Electrónico"
      name="email"
      placeholder="Correo electrónico"
      validation="required|email"
      :validation-messages="{
        required: 'El correo electrónico es obligatorio',
        email: 'El correo electrónico no es válido  ',
      }"
    />

    <FormKit type="submit">Enviar Instrucciones</FormKit>
  </FormKit>
</template>
