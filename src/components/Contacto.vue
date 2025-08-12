<template>
  <section class="page-section" id="contacto">
    <h1>Contacto</h1>
    <form @submit.prevent="submitForm" class="contact-form" novalidate>
      <input
        type="text"
        v-model.trim="nombre"
        placeholder="Nombre *"
        :class="{ invalid: errors.nombre }"
        required
      />
      <span v-if="errors.nombre" class="error-msg">{{ errors.nombre }}</span>

      <input
        type="email"
        v-model.trim="email"
        placeholder="Email *"
        :class="{ invalid: errors.email }"
        required
      />
      <span v-if="errors.email" class="error-msg">{{ errors.email }}</span>

      <input
        type="tel"
        v-model.trim="telefono"
        placeholder="Teléfono (opcional)"
        pattern="^\\+?[0-9]{7,15}$"
      />
      <span v-if="errors.telefono" class="error-msg">{{ errors.telefono }}</span>

      <textarea
        v-model.trim="mensaje"
        placeholder="Mensaje *"
        :class="{ invalid: errors.mensaje }"
        rows="5"
        required
      ></textarea>
      <span v-if="errors.mensaje" class="error-msg">{{ errors.mensaje }}</span>

      <label class="checkbox-container">
        <input type="checkbox" v-model="acceptTerms" />
        Acepto los <a href="#" target="_blank">términos y condiciones</a> *
      </label>
      <span v-if="errors.acceptTerms" class="error-msg">{{ errors.acceptTerms }}</span>

      <button type="submit" :disabled="loading">
        {{ loading ? "Enviando..." : "Enviar" }}
      </button>
    </form>

    <div v-if="successMessage" class="success-message">
      {{ successMessage }}
    </div>
  </section>
</template>

<script>
export default {
  data() {
    return {
      nombre: '',
      email: '',
      telefono: '',
      mensaje: '',
      acceptTerms: false,
      errors: {},
      loading: false,
      successMessage: ''
    };
  },
  methods: {
    validate() {
      this.errors = {};

      if (!this.nombre) {
        this.errors.nombre = 'El nombre es obligatorio.';
      }

      if (!this.email) {
        this.errors.email = 'El email es obligatorio.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
        this.errors.email = 'Email no válido.';
      }

      if (this.telefono && !/^\+?[0-9]{7,15}$/.test(this.telefono)) {
        this.errors.telefono = 'Número de teléfono no válido.';
      }

      if (!this.mensaje) {
        this.errors.mensaje = 'El mensaje es obligatorio.';
      } else if (this.mensaje.length < 10) {
        this.errors.mensaje = 'El mensaje debe tener al menos 10 caracteres.';
      }

      if (!this.acceptTerms) {
        this.errors.acceptTerms = 'Debes aceptar los términos y condiciones.';
      }

      return Object.keys(this.errors).length === 0;
    },

    submitForm() {
      if (!this.validate()) {
        return;
      }

      this.loading = true;
      this.successMessage = '';

      // Simulación de envío (puedes reemplazar con axios o fetch)
      setTimeout(() => {
        alert(`Gracias, ${this.nombre}. Tu mensaje ha sido enviado.`);
        this.nombre = '';
        this.email = '';
        this.telefono = '';
        this.mensaje = '';
        this.acceptTerms = false;
        this.errors = {};
        this.loading = false;
        this.successMessage = '¡Mensaje enviado correctamente! Gracias por contactarnos.';
      }, 1500);
    }
  }
};
</script>

<style scoped>
.page-section {
  padding: 100px 20px 60px;
  max-width: 600px;
  margin: auto;
  text-align: center;
}

.page-section h1 {
  color: #2575fc;
  font-size: 2.8rem;
  margin-bottom: 25px;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
  text-align: left;
}

.contact-form input,
.contact-form textarea {
  padding: 12px 15px;
  border: 2px solid #2575fc;
  border-radius: 8px;
  font-size: 1rem;
  resize: vertical;
  outline: none;
  transition: border-color 0.3s ease;
}

.contact-form input:focus,
.contact-form textarea:focus {
  border-color: #45a1ff;
}

.contact-form input.invalid,
.contact-form textarea.invalid {
  border-color: #e74c3c;
}

.error-msg {
  color: #e74c3c;
  font-size: 0.85rem;
  margin-top: -10px;
  margin-bottom: 10px;
}

.checkbox-container {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.9rem;
  color: #333;
}

.checkbox-container input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.checkbox-container a {
  color: #2575fc;
  text-decoration: underline;
  cursor: pointer;
}

.contact-form button {
  background-color: #2575fc;
  color: white;
  padding: 14px 0;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  font-size: 1.1rem;
  transition: background-color 0.3s ease;
  user-select: none;
}

.contact-form button:hover:not(:disabled) {
  background-color: #1a57b8;
}

.contact-form button:disabled {
  background-color: #8cb5f9;
  cursor: not-allowed;
}

.success-message {
  margin-top: 20px;
  color: #27ae60;
  font-weight: 600;
  font-size: 1.2rem;
  text-align: center;
}

/* Responsive */
@media (max-width: 600px) {
  .page-section {
    padding: 80px 15px 40px;
  }
}
</style>
