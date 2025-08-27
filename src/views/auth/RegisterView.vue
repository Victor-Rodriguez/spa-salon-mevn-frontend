<script setup>
import { inject } from "vue";
import { reset } from "@formkit/vue";
import authAPI from "@/api/authAPI";

const toast = inject("toast");

const handleSubmit = async ({ password_confirm, ...FormData }) => {
  try {
    const { data } = await authAPI.register(FormData);
    toast.open({ message: data.message, type: "success" });
    reset("register-form");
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
    Crea una Cuenta
  </h1>
  <p class="my-5 text-2xl text-center text-white">
    Crea tu cuenta para acceder a todas las funcionalidades de la aplicación.
  </p>

  <!-- Formulario de registro -->
  <FormKit
    id="register-form"
    type="form"
    :actions="false"
    incomplete-message="Por favor, completa el formulario"
    @submit="handleSubmit"
  >
    <FormKit
      type="text"
      label="Nombre"
      name="name"
      placeholder="Tu nombre"
      validation="required|length:3"
      :validation-messages="{
        required: 'El nombre es obligatorio',
        length: 'El nombre es muy corto',
      }"
    />

    <FormKit
      type="email"
      label="Correo Electrónico"
      name="email"
      placeholder="Tu correo electrónico"
      validation="required|email"
      :validation-messages="{
        required: 'El correo electrónico es obligatorio',
        email: 'El correo electrónico no es válido  ',
      }"
    />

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

    <FormKit
      type="password"
      label="Repetir Contraseña"
      name="password_confirm"
      placeholder="Repite tu contraseña"
      validation="required|confirm"
      :validation-messages="{
        required: 'La contraseña es obligatoria',
        confirm: 'Las contraseñas no coinciden',
      }"
    />
    <FormKit type="submit">Crear Cuenta</FormKit>
  </FormKit>
</template>
