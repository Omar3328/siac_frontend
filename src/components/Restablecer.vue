<template>
  <div class="page-section">
    <h1>Restablecer Contraseña</h1>
    <form @submit.prevent="restablecer">
      <input v-model="email" type="email" placeholder="Tu correo" required />
      <input v-model="codigo" type="text" placeholder="Código recibido" required />
      <input v-model="password" type="password" placeholder="Nueva contraseña" required />
      <button type="submit">Cambiar Contraseña</button>
    </form>
    <p v-if="mensaje">{{ mensaje }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      email: "",
      codigo: "",
      password: "",
      mensaje: ""
    };
  },
  methods: {
    async restablecer() {
      const res = await fetch("http://localhost:8000/api/password/reset-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: this.email,
          codigo: this.codigo,
          password: this.password
        })
      });
      const data = await res.json();
      this.mensaje = data.message;
      if (res.ok) this.$router.push("/login");
    }
  }
};
</script>

<style scoped>
.page-section {
  padding: 20px;
  max-width: 400px;
  margin: auto;
}
</style>
