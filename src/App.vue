<template>
  <div id="app" :class="{ 'has-navbar': showNavbar }">
    <Home v-if="showNavbar" />
    <router-view />
  </div>
</template>

<script>
import Home from "./components/Home.vue";

export default {
  name: "App",
  components: { Home },

  computed: {
    isLoggedIn() {
      return !!localStorage.getItem('token');
    },
    showNavbar() {
      const noNavRoutes = ['/login', '/register'];
      return this.isLoggedIn && !noNavRoutes.includes(this.$route.path);
    }
  }
};
</script>

<style>
html, body, #app {
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: auto;
  font-family: Arial, sans-serif;
  background: #f5f5f5;
  min-height: 100vh;
}

#app.has-navbar {
  padding-top: 60px; /* Solo cuando navbar visible */
}
</style>
