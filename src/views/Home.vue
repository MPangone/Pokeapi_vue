<template>
  <div class="home-page">
    <h1 class="pokedex-title">Pokedex</h1>

    <h2>Olá {{ auth.username }}, seja bem-vindo a sua Pokedex </h2>

    <div class="cards">
      <div
        class="pokemon-card"
        v-for="pokemon in pokemonStore.pokemons"
        :key="pokemon.name"
      >
        <img
          :src="getPokemonImage(pokemon.url)"
          :alt="pokemon.name"
        />
        <span>{{ pokemon.name }}</span>
      </div>
    </div>

    <button class="logout" @click="logout">Sair</button>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '../stores/authStore'
import { usePokemonStore } from '../stores/pokemonStore'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const pokemonStore = usePokemonStore()
const router = useRouter()

onMounted(() => {
  // 🔓 libera o scroll da página
  document.body.style.overflow = 'auto'
  document.body.style.margin = '0'

  pokemonStore.fetchPokemons()
})

onUnmounted(() => {
  // segurança: mantém o comportamento padrão
  document.body.style.overflow = 'auto'
})

function logout() {
  auth.logout()
  router.push('/')
}

function getPokemonImage(url) {
  const id = url.split('/').filter(Boolean).pop()
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
}
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  background-color: #ffeb3b;
  border: 10px solid #000;

  padding: 30px;
  box-sizing: border-box;
}

/* título */
.pokedex-title {
  text-align: center;
  color: #d32f2f;
  font-size: 48px;
  font-weight: 900;
  margin-bottom: 20px;
  letter-spacing: 2px;
}

.home-page h2 {
  color: #000;
  margin-bottom: 30px;
  font-size: 28px;
}

/* grid */
.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}

/* card */
.pokemon-card {
  background-color: #000;
  border-radius: 16px;
  padding: 25px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  color: #fff;
  text-transform: capitalize;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
}

.pokemon-card img {
  width: 180px;
  height: 180px;
  margin-bottom: 12px;
}

.pokemon-card span {
  font-size: 26px;
  font-weight: 800;
}

/* botão sair */
.logout {
  margin-top: 40px;
  padding: 12px 24px;
  background-color: #000;
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  cursor: pointer;
}
</style>
