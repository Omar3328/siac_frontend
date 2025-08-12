<template>
  <main>
    <section class="page-section" id="funciones">
      <h1>Funciones de SIAC</h1>
      <p>
        SIAC está diseñado para ofrecer una experiencia de conducción segura, inteligente y conectada, con múltiples funcionalidades que garantizan protección y comodidad.
      </p>

      <ul class="functions-list">
        <li class="function-item">
          <span class="icon">📷</span>
          <div>
            <strong>Cámaras integradas:</strong> Monitoreo continuo de puntos ciegos y asistencia visual para estacionamiento en espacios reducidos.
          </div>
        </li>
        <li class="function-item">
          <span class="icon">🚨</span>
          <div>
            <strong>Sensores de proximidad:</strong> Alertas instantáneas de colisión inminente para evitar accidentes.
          </div>
        </li>
        <li class="function-item">
          <span class="icon">😴</span>
          <div>
            <strong>Detección de fatiga:</strong> Análisis en tiempo real del estado del conductor mediante cámaras internas, para prevenir distracciones y somnolencia.
          </div>
        </li>
        <li class="function-item">
          <span class="icon">⌚</span>
          <div>
            <strong>Conectividad con smartwatch:</strong> Recibe notificaciones y alertas críticas directamente en tu reloj inteligente para una respuesta inmediata.
          </div>
        </li>
        <li class="function-item">
          <span class="icon">🗺️</span>
          <div>
            <strong>Visualización de rutas seguras:</strong> App móvil y PWA con mapas optimizados para sugerir trayectos libres de riesgos y congestionamientos.
          </div>
        </li>
        <li class="function-item">
          <span class="icon">📊</span>
          <div>
            <strong>Historial y reportes:</strong> Registro detallado de alertas y eventos para mejorar hábitos de conducción.
          </div>
        </li>
        <li class="function-item">
          <span class="icon">🔄</span>
          <div>
            <strong>Actualizaciones OTA:</strong> Mantén tu SIAC siempre al día con las últimas mejoras y nuevas funciones vía actualizaciones inalámbricas.
          </div>
        </li>
        <li class="function-item">
          <span class="icon">🌙</span>
          <div>
            <strong>Modo Nocturno:</strong> Ajuste automático de alertas y visualización para conducción segura en condiciones de poca luz.
          </div>
        </li>
        <li class="function-item">
          <span class="icon">⚙️</span>
          <div>
            <strong>Integración con sistemas del vehículo:</strong> Compatible con alertas del sistema ABS, control de estabilidad y frenado automático.
          </div>
        </li>
      </ul>
    </section>
  </main>
</template>

<script>
export default {
  name: "Funciones",
};
</script>

<style scoped>
main {
  padding-top: 60px; /* importante para que no quede debajo del navbar */
  min-height: 100vh;
  background: #f5f5f5;
  overflow-y: auto;
}

.page-section {
  padding: 40px 20px 60px;
  max-width: 900px;
  margin: auto;
}

.page-section h1 {
  color: #2575fc;
  font-size: 2.8rem;
  margin-bottom: 25px;
  text-align: center;
  font-weight: 700;
}

.page-section p {
  font-size: 1.3rem;
  color: #444;
  max-width: 700px;
  margin: 0 auto 30px;
  text-align: center;
  line-height: 1.5;
}

.functions-list {
  list-style: none;
  padding: 0;
  max-width: 700px;
  margin: auto;
}

.function-item {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  margin-bottom: 20px;
  padding: 10px 15px;
  border-radius: 8px;
  transition: background-color 0.3s ease, transform 0.3s ease;
  cursor: default;
}

.function-item:hover {
  background-color: #e0f0ff;
  transform: scale(1.03);
}

.icon {
  font-size: 2rem;
  color: #2575fc;
  flex-shrink: 0;
  margin-top: 3px;
  transition: color 0.3s ease;
}

.function-item:hover .icon {
  color: #1a52d1;
}

.function-item strong {
  font-weight: 600;
  color: #1a1a1a;
}
</style>
