<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <div class="container">
      <div class="logo">SIAC</div>
      <div class="links">
        <router-link to="/inicio">Inicio</router-link>
        <router-link to="/funciones">Funciones</router-link>
        <router-link to="/beneficios">Beneficios</router-link>
        <router-link to="/contacto">Contacto</router-link>
        <router-link to="/nosotros">Sobre Nosotros</router-link>
        <!-- Botón Cerrar sesión -->
        <a href="#" @click.prevent="logout" class="logout-btn">Cerrar sesión</a>
      </div>
      <button class="menu-btn" @click="toggleMenu">☰</button>
    </div>

    <div v-if="isOpen" class="mobile-menu">
      <router-link to="/inicio" @click="toggleMenu">Inicio</router-link>
      <router-link to="/funciones" @click="toggleMenu">Funciones</router-link>
      <router-link to="/beneficios" @click="toggleMenu">Beneficios</router-link>
      <router-link to="/contacto" @click="toggleMenu">Contacto</router-link>
      <router-link to="/nosotros" @click="toggleMenu">Sobre Nosotros</router-link>
      <a href="#" @click.prevent="logout" class="logout-btn">Cerrar sesión</a>
    </div>
  </nav>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      isOpen: false,
      isScrolled: false,
    };
  },
  methods: {
    toggleMenu() {
      this.isOpen = !this.isOpen;
    },
    handleScroll() {
      this.isScrolled = window.scrollY > 20;
    },
    async logout() {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          this.$router.push('/login');
          return;
        }

        await axios.post('/api/logout', {}, {
          headers: { Authorization: `Bearer ${token}` }
        });

        localStorage.removeItem('token');
        this.$router.push('/login');
      } catch (error) {
        console.error('Error al cerrar sesión:', error);
        localStorage.removeItem('token');
        this.$router.push('/login');
      }
    }
  },
  mounted() {
    window.addEventListener("scroll", this.handleScroll);
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.handleScroll);
  }
};
</script>
<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.navbar {
  position: fixed;
  width: 100%;
  top: 0;
  background: linear-gradient(90deg, #0a3d62, #1e3799);
  color: white;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
  z-index: 1000;
  transition: background 0.4s ease-in-out, box-shadow 0.3s ease-in-out;
  height: 60px;
  display: flex;
  align-items: center;
  backdrop-filter: blur(6px);
}

.navbar.scrolled {
  background: linear-gradient(90deg, #1e3799, #0c2461);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
}

.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 0 24px;
  max-width: 1200px;
  margin: auto;
}

.logo {
  font-size: 1.6rem;
  font-weight: bold;
  color: #00d2ff;
  letter-spacing: 1px;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.logo:hover {
  transform: scale(1.05);
}

.links {
  display: flex;
  gap: 24px;
  align-items: center;
}

.links a {
  position: relative;
  color: white;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.3s ease;
  cursor: pointer;
  padding: 6px 0;
}

.links a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0%;
  height: 2px;
  background: #00d2ff;
  transition: width 0.3s ease;
  border-radius: 2px;
}

.links a:hover {
  color: #00d2ff;
}

.links a:hover::after {
  width: 100%;
}

.logout-btn {
  color: #ff4d4f;
  font-weight: 700;
  transition: color 0.3s ease;
}

.logout-btn:hover {
  color: #ff7875;
}

.menu-btn {
  display: none;
  font-size: 1.8rem;
  background: none;
  border: none;
  color: #00d2ff;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.menu-btn:hover {
  transform: rotate(90deg);
}

.mobile-menu {
  background: #0c2461;
  padding: 15px 20px;
  display: flex;
  flex-direction: column;
  animation: slideDown 0.3s ease forwards;
  position: fixed;
  top: 60px;
  width: 100%;
  z-index: 999;
  border-top: 2px solid rgba(0, 210, 255, 0.2);
}

.mobile-menu a {
  color: white;
  padding: 12px;
  border-radius: 6px;
  text-decoration: none;
  transition: background 0.3s ease, padding-left 0.3s ease;
}

.mobile-menu a:hover {
  background: rgba(0, 210, 255, 0.2);
  padding-left: 18px;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .links {
    display: none;
  }
  .menu-btn {
    display: block;
  }
}
</style>
