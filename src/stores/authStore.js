import { defineStore } from 'pinia'


export const useAuthStore = defineStore('auth', {
state: () => ({
isLogged: false,
username: ''
}),


actions: {
login(name) {
this.isLogged = true
this.username = name
},
logout() {
this.isLogged = false
this.username = ''
}
}
})