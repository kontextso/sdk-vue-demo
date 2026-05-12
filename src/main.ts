import { KontextAdsPlugin } from '@kontextso/sdk-vue'
import { createApp } from 'vue'
import App from './App.vue'
import { PLACEMENT_CODE, PUBLISHER_TOKEN } from './constants'
import './default.css'

const getRandomId = () => Date.now() + Math.random().toString(36).substring(2, 15)

const app = createApp(App)

app.use(KontextAdsPlugin, {
  publisherToken: PUBLISHER_TOKEN,
  userId: getRandomId(),
  conversationId: getRandomId(),
  userEmail: 'test@test.com',
  enabledPlacementCodes: [PLACEMENT_CODE],
  onEvent: (event) => {
    console.log(event)
  },
})

app.mount('#app')
