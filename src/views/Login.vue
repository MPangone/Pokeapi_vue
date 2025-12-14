<template>
  <div class="login-page">
    <div class="login-card">
      <h1>Bem-vindo</h1>
      <p>Entre para ver os Pokémons</p>

      <input
        v-model="username"
        placeholder="Digite seu nome"
        type="text"
      />

      <button @click="login">Entrar</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../stores/authStore'
import { useRouter } from 'vue-router'

const username = ref('')
const auth = useAuthStore()
const router = useRouter()

function login() {
  if (!username.value) return alert('Digite um nome')
  auth.login(username.value)
  router.push('/home')
}

/* trava o scroll da tela */
onMounted(() => {
  document.body.style.margin = '0'
  document.body.style.overflow = 'hidden'
})
</script>

<style scoped>
/* garante que nada estoure a tela */
* {
  box-sizing: border-box;
}

.login-page {
  height: 100vh;
  width: 100vw;

  background: linear-gradient(to bottom, #d32f2f 50%, #ffffff 50%);

  display: flex;
  justify-content: center;
  align-items: center;

  /* borda preta real, sem branco antes */
  border: 10px solid #000;
}

/* card circular */
.login-card {
  background-color: #000000;
  width: 320px;
  height: 320px;
  border-radius: 50%;

  padding: 40px;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  text-align: center;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);
}

.login-card h1 {
  color: #ffffff;
  margin-bottom: 8px;
}

.login-card p {
  color: #cccccc;
  margin-bottom: 16px;
  font-size: 14px;
}

.login-card input {
  width: 100%;
  padding: 10px;
  margin-bottom: 12px;
  border-radius: 20px;
  border: none;
  outline: none;
  text-align: center;
}

.login-card button {
  width: 100%;
  padding: 10px;
  border-radius: 20px;
  border: none;
  background-color: #d32f2f;
  color: #ffffff;
  font-weight: bold;
  cursor: pointer;
}

.login-card button:hover {
  opacity: 0.9;
}
</style>
