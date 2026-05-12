<script setup lang="ts">
import { InlineAd, useAds } from '@kontextso/sdk-vue'
import { computed, ref } from 'vue'
import { PLACEMENT_CODE } from './constants'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

const { addMessage } = useAds()

const theme = ref<'light' | 'dark'>('light')
const isLoading = ref(false)
const messages = ref<Message[]>([])

const getRandomId = () => Date.now() + Math.random().toString(36).substring(2, 15)

const lastAssistantId = computed(() => [...messages.value].reverse().find((m) => m.role === 'assistant')?.id)

function onSubmit(e: Event) {
  e.preventDefault()
  const form = e.target as HTMLFormElement
  const formData = new FormData(form)
  const content = (formData.get('message') as string)?.trim()
  if (!content) return
  form.reset()

  const userMsg: Message = { id: getRandomId(), role: 'user', content }
  messages.value.push(userMsg)
  addMessage({ ...userMsg, createdAt: new Date() })

  isLoading.value = true
  setTimeout(async () => {
    const assistantMsg: Message = {
      id: getRandomId(),
      role: 'assistant',
      content: 'This is a test response from the assistant.',
    }
    messages.value.push(assistantMsg)
    await addMessage({ ...assistantMsg, createdAt: new Date() })
    isLoading.value = false
  }, 5000)
}

function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}
</script>

<template>
  <div class="container" :data-theme="theme">
    <div class="page">
      <header>
        <button type="button" @click="toggleTheme">Switch to {{ theme === 'light' ? 'Dark' : 'Light' }} theme</button>
      </header>
      <main>
        <div>
          <div v-for="message in messages" :key="message.id">
            <p>
              <strong>{{ message.role }}</strong>:
            </p>
            <p>{{ message.content }}</p>

            <InlineAd
              v-if="message.role === 'assistant' && message.id === lastAssistantId && !isLoading"
              :code="PLACEMENT_CODE"
              :messageId="message.id"
              :theme="`v2-${theme}`"
            />
          </div>

          <p v-if="isLoading">Loading...</p>
        </div>
      </main>
      <footer>
        <form @submit="onSubmit">
          <textarea name="message" :disabled="isLoading" required rows="5" placeholder="Type your message here..." />
          <div>
            <button type="submit" :disabled="isLoading">Send</button>
          </div>
        </form>
      </footer>
    </div>
  </div>
</template>
