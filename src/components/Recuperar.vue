<template>
  <div class="page-section">
    <h1>Recuperar Contraseña</h1>
    <form @submit.prevent="enviarCodigo">
      <input v-model="email" type="email" placeholder="Tu correo" required />
      <button type="submit">Enviar Código</button>
    </form>
    <p v-if="mensaje">{{ mensaje }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      email: "",
      mensaje: ""
    };
  },
  methods: {
    async enviarCodigo() {
      const res = await fetch("http://localhost:8000/api/password/send-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: this.email })
      });
      const data = await res.json();
      this.mensaje = data.message;
      if (res.ok) this.$router.push("/restablecer");
    }
  }
};
</script>

<style scoped>.page-section {
  padding: 30px;
  max-width: 420px;
  margin: 50px auto;
  background: #ffffff;
  border-radius: 15px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  text-align: center;
  animation: fadeIn 0.5s ease-in-out;
}

.page-section h1 {
  font-size: 26px;
  color: #2d3748;
  margin-bottom: 20px;
}

.page-section form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.page-section input {
  padding: 12px 15px;
  font-size: 16px;
  border: 1px solid #cbd5e0;
  border-radius: 8px;
  outline: none;
  transition: all 0.3s ease;
}

.page-section input:focus {
  border-color: #4cafef;
  box-shadow: 0 0 6px rgba(76, 175, 239, 0.4);
}

.page-section button {
  padding: 12px;
  font-size: 16px;
  color: #fff;
  background: linear-gradient(90deg, #4cafef, #3b82f6);
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.page-section button:hover {
  background: linear-gradient(90deg, #3b82f6, #2563eb);
  transform: translateY(-2px);
}

.page-section p {
  margin-top: 15px;
  font-size: 14px;
  color: #38a169;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
