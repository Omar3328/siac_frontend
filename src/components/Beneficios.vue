<template>
  <section class="page-section" id="beneficios">
    <h1>Beneficios de SIAC</h1>
    <p>
      Con SIAC, no solo mejoras la seguridad vial, sino que también experimentas una conducción más cómoda y confiable gracias a nuestra tecnología avanzada e integrada.
    </p>

    <div class="benefits-list">
      <div class="benefit-item">
        <span class="icon pulse">✔️</span>
        <div>
          <h3>Seguridad Mejorada</h3>
          <p>Alertas en tiempo real para evitar colisiones y monitoreo continuo de puntos ciegos.</p>
        </div>
      </div>
      <div class="benefit-item">
        <span class="icon car-icon">🚗</span>
        <div>
          <h3>Asistencia de Estacionamiento</h3>
          <p>Cámaras integradas que facilitan maniobras en espacios reducidos.</p>
        </div>
      </div>
      <div class="benefit-item">
        <span class="icon blink">🧠</span>
        <div>
          <h3>Detección de Fatiga</h3>
          <p>Monitoreo del estado del conductor para alertar en caso de fatiga o distracción.</p>
        </div>
      </div>
      <div class="benefit-item">
        <span class="icon spin">⌚</span>
        <div>
          <h3>Conectividad Inteligente</h3>
          <p>Integración con smartwatch para recibir alertas y mantener al conductor informado.</p>
        </div>
      </div>
      <div class="benefit-item">
        <span class="icon zoom">🌐</span>
        <div>
          <h3>Rutas Seguras</h3>
          <p>Visualización de rutas optimizadas y seguras en la app móvil y PWA.</p>
        </div>
      </div>
    </div>

    <button @click="contacto" class="cta-btn">Contáctanos para más información</button>
  </section>
</template>

<script>
export default {
  methods: {
    contacto() {
      const contactoSection = document.querySelector('#contacto');
      if (contactoSection) {
        contactoSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }
}
</script>

<style scoped>
.page-section {
  padding: 100px 20px 60px;
  max-width: 900px;
  margin: auto;
  text-align: center;
}

.page-section h1 {
  color: #2575fc;
  font-size: 3rem;
  margin-bottom: 30px;
  font-weight: 700;
}

.page-section p {
  font-size: 1.4rem;
  color: #444;
  line-height: 1.6;
  margin-bottom: 40px;
}

.benefits-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 30px;
  margin-bottom: 50px;
}

.benefit-item {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  max-width: 400px;
  text-align: left;
}

.benefit-item .icon {
  font-size: 2.2rem;
  color: #2575fc;
  flex-shrink: 0;
  margin-top: 5px;
}

/* Animación: pulse para ✔️ */
.pulse {
  animation: pulse 2s infinite;
}
@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.7;
  }
}

/* Animación: carro moviéndose */
.car-icon {
  display: inline-block;
  animation: car-move 2.5s ease-in-out infinite;
}
@keyframes car-move {
  0%, 100% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(8px);
  }
}

/* Animación: parpadeo lento para 🧠 */
.blink {
  animation: blink 3s infinite;
}
@keyframes blink {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
}

/* Animación: giro suave para ⌚ */
.spin {
  display: inline-block;
  animation: spin 4s linear infinite;
  transform-origin: 50% 50%;
}
@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* Animación: zoom in/out para 🌐 */
.zoom {
  animation: zoom 3s ease-in-out infinite;
}
@keyframes zoom {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.15);
  }
}

.benefit-item h3 {
  margin: 0 0 8px;
  font-size: 1.25rem;
  font-weight: 600;
  color: #1a1a1a;
}

.benefit-item p {
  margin: 0;
  color: #555;
  font-size: 1.1rem;
}

.cta-btn {
  background-color: #2575fc;
  color: white;
  border: none;
  padding: 14px 30px;
  font-size: 1.2rem;
  border-radius: 30px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.cta-btn:hover {
  background-color: #1a52d1;
}
</style>
