<template>
  <div class="page-container">
    <div class="left-panel">
      <h1 class="project-name">SIAC</h1>
      <p class="tagline">Tu solución inteligente en un solo lugar.</p>
      <img
        src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
        alt="Mascota"
        class="side-image"
      />
    </div>

    <div class="login-container">
      <h2><i class="fas fa-sign-in-alt"></i> Iniciar Sesión</h2>
      <form @submit.prevent="login" novalidate>
        <div class="input-group">
          <i class="fas fa-envelope"></i>
          <input v-model="email" type="email" placeholder="Email" required />
        </div>
        <div class="input-group">
          <i class="fas fa-lock"></i>
          <input v-model="password" type="password" placeholder="Password" required />
        </div>
        <button type="submit">Entrar</button>
      </form>
      <div class="login-footer">
        ¿No tienes cuenta? <router-link to="/register">Regístrate aquí</router-link>
        <br />
        <router-link to="/recuperar">¿Olvidaste tu contraseña?</router-link>
      </div>
    </div>
  </div>
</template>


<script>
import http from '../plugins/http'; // axios o tu cliente HTTP configurado

export default {
  data() {
    return {
      email: '',
      password: '',
    };
  },
  methods: {
    async login() {
      try {
        const res = await http.post('/login', {
          email: this.email,
          password: this.password,
        });

        localStorage.setItem('token', res.data.token);
        localStorage.setItem('rol', res.data.rol);

        alert('¡Login exitoso!');

        if (res.data.rol === 'admin') {
          this.$router.push('/dashboard');
        } else if (res.data.rol === 'usuario') {
          this.$router.push('/inicio');
        } else {
          this.$router.push('/login');
        }
      } catch (error) {
        alert('Credenciales incorrectas o error en login');
        console.error(error);
      }
    },
  },
};
</script>

<style>
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css');
@import url('https://fonts.googleapis.com/css2?family=Roboto&display=swap');

html,
body {
  margin: 0;
  padding: 0;
  height: 100%;
  font-family: 'Roboto', sans-serif;
  background: #f0f3f5;
  overflow: hidden;
}

.page-container {
  display: flex;
  height: 100vh;
  width: 100vw;
}

/* Left Panel */
.left-panel {
  flex: 1;
  background: linear-gradient(135deg, #6a11cb, #2575fc);
  color: #fff;
  padding: 4rem 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  user-select: none;
  position: relative;
  overflow: hidden;
}

.left-panel::before {
  content: '';
  position: absolute;
  top: -60%;
  left: -30%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    circle at center,
    rgba(255, 255, 255, 0.15),
    transparent 70%
  );
  transform: rotate(30deg);
  pointer-events: none;
  filter: blur(50px);
}

.project-name {
  font-size: 5rem;
  font-weight: 900;
  margin: 0 0 1rem 0;
  letter-spacing: 12px;
  text-shadow: 0 0 15px rgba(255, 255, 255, 0.7);
  z-index: 1;
}

.tagline {
  font-size: 1.7rem;
  margin-bottom: 4rem;
  font-weight: 500;
  max-width: 70%;
  z-index: 1;
  text-shadow: 0 0 6px rgba(0, 0, 0, 0.2);
  line-height: 1.4;
  letter-spacing: 0.03em;
}

.side-image {
  width: 160px;
  opacity: 0.9;
  filter: drop-shadow(0 0 8px rgba(0, 0, 0, 0.4));
  animation: float 4s ease-in-out infinite;
  z-index: 1;
  user-select: none;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-15px);
  }
}

/* Login Container */
.login-container {
  flex: 1;
  padding: 4rem 4rem;
  color: #444;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: #fff;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12), inset 0 0 15px #ddd;
  overflow-y: auto;
  border-radius: 0 0 0 50px;
  position: relative;
  z-index: 2;
}

.login-container h2 {
  text-align: center;
  margin-bottom: 2.5rem;
  font-weight: 700;
  font-size: 2.3rem;
  color: #3a3a3a;
  letter-spacing: 0.06em;
}

.login-container h2 i {
  margin-right: 10px;
  color: #6a11cb;
  text-shadow: 0 0 6px #6a11cb;
}

.input-group {
  position: relative;
  margin-bottom: 1.5rem;
  width: 50%;
}

.input-group i {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: #888;
  font-size: 1.3rem;
  transition: color 0.3s ease;
}

.input-group input {
  width: 100%;
  padding: 14px 14px 14px 44px;
  font-size: 1.15rem;
  border: 2px solid #ccc;
  border-radius: 12px;
  outline: none;
  transition: border-color 0.4s ease, box-shadow 0.4s ease, padding-left 0.4s ease;
  background: #fafafa;
  box-shadow: inset 0 3px 6px rgba(0, 0, 0, 0.06);
}

.input-group input::placeholder {
  color: #bbb;
  font-style: italic;
}

.input-group input:focus {
  border-color: #6a11cb;
  box-shadow: 0 0 10px #6a11cb;
  padding-left: 50px;
}

.input-group input:focus + i {
  color: #6a11cb;
}

button {
  width: 80%;
  padding: 16px 0;
  background: linear-gradient(45deg, #6a11cb, #2575fc);
  color: white;
  font-size: 1.3rem;
  font-weight: 700;
  border: none;
  border-radius: 30px;
  cursor: pointer;
  box-shadow: 0 6px 15px rgba(106, 17, 203, 0.6);
  transition: background 0.4s ease, box-shadow 0.4s ease, transform 0.3s ease;
  user-select: none;
}

button:hover {
  background: linear-gradient(45deg, #2575fc, #6a11cb);
  box-shadow: 0 10px 25px rgba(37, 117, 252, 0.7);
  transform: scale(1.05);
}

.login-footer {
  text-align: center;
  margin-top: 2.5rem;
  font-size: 1rem;
  color: #666;
  user-select: none;
}

.login-footer a {
  color: #6a11cb;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.3s ease;
}

.login-footer a:hover {
  color: #2575fc;
  text-decoration: underline;
}

/* Responsive */
@media (max-width: 800px) {
  .page-container {
    flex-direction: column;
    height: auto;
    width: 100%;
  }
  .left-panel,
  .login-container {
    flex: none;
    width: 100%;
    padding: 3rem 2rem;
    border-radius: 0 0 0 0;
  }
  .project-name {
    font-size: 3.5rem;
  }
  .login-container {
    border-radius: 0;
  }
}
</style>
