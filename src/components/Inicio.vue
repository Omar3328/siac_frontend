<template>
  <main>
    <section class="page-section" id="inicio">
      <h1>Bienvenido a SIAC</h1>
      <p>Tu solución inteligente en un solo lugar para mejorar la seguridad y comodidad al conducir.</p>
    </section>

    <section class="page-section" id="seguridad">
      <h2>Seguridad Mejorada</h2>
      <p>Alertas en tiempo real para evitar colisiones y monitoreo continuo de puntos ciegos.</p>
    </section>

    <section class="page-section" id="asistencia">
      <h2>Asistencia de Estacionamiento</h2>
      <p>Cámaras integradas que facilitan maniobras en espacios reducidos y evitan accidentes.</p>
    </section>

    <section class="page-section" id="deteccion-fatiga">
      <h2>Detección de Fatiga</h2>
      <p>Monitoreo del estado del conductor para alertar en caso de fatiga o distracción.</p>
    </section>

    <section class="page-section" id="conectividad">
      <h2>Conectividad Inteligente</h2>
      <p>Integración con smartwatch para recibir alertas y mantener al conductor informado sin distracciones.</p>
    </section>
  </main>
</template>

<style scoped>
.page-section {
  padding: 100px 20px 60px;
  max-width: 900px;
  margin: auto;
  text-align: center;
  border-bottom: 1px solid #ddd;
}

.page-section:last-child {
  border-bottom: none;
}

.page-section h1 {
  color: #2575fc;
  font-size: 2.8rem;
  margin-bottom: 15px;
}

.page-section h2 {
  color: #2575fc;
  font-size: 2.2rem;
  margin-bottom: 12px;
}

.page-section p {
  font-size: 1.2rem;
  color: #444;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.5;
}

/* Responsive */
@media (max-width: 600px) {
  .page-section {
    padding: 80px 15px 40px;
  }
  .page-section h1 {
    font-size: 2.2rem;
  }
  .page-section h2 {
    font-size: 1.8rem;
  }
  .page-section p {
    font-size: 1rem;
  }
}
</style>
