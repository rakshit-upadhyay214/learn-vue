<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Pick Profile Groups</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-list>
        <ion-card v-for="profile in profiles" :key="profile.id">
          <ion-card-header>
            <ion-card-title>{{ profile.groupName }}</ion-card-title>
            <ion-card-subtitle>{{ profile.groupEnumTypeId }}</ion-card-subtitle>
          </ion-card-header>

          <ion-card-content>
            {{ profile.createdByUserLogin }} - {{ profile.createdDate }}
          </ion-card-content>
        </ion-card>
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useApi } from '@/composables/useApi'
import { useUserStore } from '@/store/userStore'
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent} from '@ionic/vue'
const userStore = useUserStore()
const { post } = useApi()
const profiles = ref([])

const inputFields = {
      "fieldList": ["pickProfileGroupId", "groupName", "groupTypeEnumId", "facilityId", "createdByUserLogin", "createdDate"],
      "entityName": "PickProfileGroup",
      "noConditionFind": "Y"
    }
    
onMounted(async () => {
  const resp = await post('/performFind', inputFields)
  profiles.value = resp.docs
})
</script>
