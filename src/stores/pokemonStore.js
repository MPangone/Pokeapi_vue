import { defineStore } from "pinia";
import axios from "axios";

export const usePokemonStore = defineStore("pokemon", {
  state: () => ({
    pokemons: [],
    loading: false
  }),

  actions: {
    async fetchPokemons() {
      this.loading = true;
      const res = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=12");
      this.pokemons = res.data.results;
      this.loading = false;
    }
  }
});
