import { defineStore } from "pinia";

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null as string | null,
    token: null as string | null,
    error: null as string | null
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
  },

  actions: {
    setToken(token: string) {
      this.token = token
    },

    setUser(user: string) {
      this.user = user
    },

    logout() {
      this.user = null
      this.token = null
    }
}
})