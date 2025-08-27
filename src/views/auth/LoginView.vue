<script setup>
import { inject } from "vue";
import { useRouter } from "vue-router";
import authAPI from "@/api/authAPI";

const toast = inject("toast");
const router = useRouter();

const handleSubmit = async (formData) => {
  try {
    const { data: { token } } = await authAPI.login(formData);
    localStorage.setItem("AUTH_TOKEN", token);
    router.push({ name: "my-appointments" });
  } catch (error) {
    toast.open({ message: error.response.data.message, type: "error" });
  }
};
</script>

<template>
  <h1 class="text-6xl font-extrabold text-center text-white">Inicia Sesión</h1>
  <p class="my-5 text-2xl text-center text-white">
    Ingresa tus credenciales para acceder a tu cuenta.
  </p>

  <!-- Formulario de registro -->
  <FormKit
    id="loginForm"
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

    <FormKit
      type="password"
      label="Contraseña"
      name="password"
      placeholder="Contraseña"
      validation="required"
      :validation-messages="{
        required: 'La contraseña es obligatoria',
        length: 'La contraseña debe tener al menos 8 caracteres',
      }"
    />

    <FormKit type="submit">Iniciar Sesión</FormKit>
  </FormKit>
</template>
