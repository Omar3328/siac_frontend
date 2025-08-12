<template>
  <div>
    <h1>Panel de Administración</h1>
    <p>Bienvenido Admin!</p>
    <button @click="logout">Cerrar sesión</button>
  </div>
</template>

<script>
export default {
  methods: {
    logout() {
      localStorage.clear()
      this.$router.push('/login')
    }
  }
}
</script>
