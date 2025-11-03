<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Login</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-input label="Username" type="text" v-model="username"></ion-input>
      <ion-input label="Password" type="password" v-model="password"></ion-input>
      <ion-button @click="handleLogin">Login</ion-button>
    </ion-content>
  </ion-page>
</template>


<script setup lang="ts">
import axios from 'axios';
import { useRouter } from 'vue-router'
import { ref } from 'vue'
import { useApi } from '@/composables/useApi'
import { useUserStore } from '@/store/userStore'
import { IonButton, IonContent, IonInput, IonHeader, IonPage, IonToolbar, IonTitle } from "@ionic/vue";

const userStore = useUserStore()
const { post } = useApi()
const username = ref('');
const password = ref('');
const errorMessage = ref('');
const router = useRouter();

async function handleLogin() {
  try {
    const data = await post('/login', {
      USERNAME: username.value,
      PASSWORD: password.value,
    })

    if (data.token) {
      router.push('/pickProfileGroup')
    }
    userStore.setToken(data.token)
    userStore.setUser(data.user)
  } catch (err) {
    userStore.error = 'Invalid username or password'
  }
}
</script>