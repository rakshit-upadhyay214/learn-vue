<template>
    <ion-page>
        <ion-header>
        <ion-toolbar color="primary">
            <ion-title>Pick Profile Group Details</ion-title>
        </ion-toolbar>
        </ion-header>
        <ion-content class="ion-padding">
            <ion-grid>
                <ion-row>
                <ion-col v-for="profileGroup in pickProfileGroup" :key="profileGroup.pickProfileGroupId">
                    <ion-card>
                    <ion-card-header>
                        <ion-card-title>Overview</ion-card-title>
                    </ion-card-header>
                    <ion-card-content>
                        <li>Name: {{ profileGroup.groupName }}</li>
                        <li>Type: {{ profileGroup.groupTypeEnumId }}</li>
                        <li>Facility ID: {{ profileGroup.facilityId }}</li>
                        <li>Created By: {{ profileGroup.createdByUserLogin }}</li>
                        <li>Created Date: {{ profileGroup.createdDate }}</li>
                    </ion-card-content>
                    </ion-card>
                </ion-col>
                </ion-row>
                <ion-card>
                    <ion-card-header>
                            <ion-card-title>Pick Profiles</ion-card-title>
                    </ion-card-header>
                    <ion-card-content>
                        <ion-row v-for="pickProfile in pickProfileList" :key="pickProfile.pickProfileId">
                            <ion-col>
                                <ion-card>
                                    <ion-card-header>
                                        <ion-card-title>{{ pickProfile.profileName }}</ion-card-title>
                                    </ion-card-header>
                                    <ion-card-content>
                                        <li>Description: {{ pickProfile.description }}</li>
                                        <li>Created By: {{ pickProfile.createdByUserLogin }}</li>
                                        <li>Created Date: {{ pickProfile.createdDate }}</li>
                                    </ion-card-content>
                                </ion-card>
                            </ion-col>
                        </ion-row>
                    </ion-card-content>
                </ion-card>
            </ion-grid>
        </ion-content>
    </ion-page>
</template>


<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useApi } from '@/composables/useApi'
import { useUserStore } from '@/store/userStore'
import { useRoute } from 'vue-router'
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, onIonViewDidEnter} from '@ionic/vue'

const userStore = useUserStore()
const route = useRoute()
const { post } = useApi()
const pickProfileGroup = ref()
const pickProfileList = ref([])
const pickProfileGroupId = route.params.id
const props = defineProps({
  pickProfileGroupId: String
})


onIonViewDidEnter(async()=>{
    await getPickProfileGroupDetails();
    if (pickProfileGroup.value) {
        await fetchPickProfiles();
    }
})

async function getPickProfileGroupDetails() {
    const inputFields = {
        "fieldList": ["pickProfileGroupId", "groupName", "groupTypeEnumId", "facilityId", "createdByUserLogin", "createdDate"],
        "entityName": "PickProfileGroup",
        "noConditionFind": "Y",
        "inputFields": {
          "pickProfileGroupId": pickProfileGroupId  
        }
    }
    const resp = await post('/performFind', inputFields)
    pickProfileGroup.value = resp.docs;
}


async function fetchPickProfiles() {
    const inputFields = {
        "fieldList": ["pickProfileId", "pickProfileGroupId", "profileName", "description", "createdByUserLogin", "createdDate"],
        "entityName": "PickProfile",
        "noConditionFind": "Y",
        "inputFields": {
          "pickProfileGroupId": pickProfileGroupId  
        }
    }
    const resp = await post('/performFind', inputFields)
    pickProfileList.value = resp.docs;
}
</script>
