<template>
  <v-container class="fill-height" fluid>
    <v-row justify="center" align="center" class="text-center">
      <v-col cols="12" md="6" lg="4">
        <v-card class="pa-6">
          <v-card-text>
            <v-progress-circular
              color="primary"
              indeterminate
              size="64"
              class="mb-4"
            />
            <div class="text-h6 mb-2">
              Finalizing sign-in…
            </div>
            <div class="text-body-2" v-if="message">
              {{ message }}
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { supabase } from '@/services/supabase'

const router = useRouter()
const authStore = useAuthStore()
const message = ref<string>('Please wait while we complete your authentication.')

onMounted(async () => {
  try {
    const { data: { session }, error } = await supabase.auth.getSession()

    if (error) {
      message.value = error.message
      setTimeout(() => router.replace('/login'), 2000)
      return
    }

    if (session?.access_token) {
      const { error: exchangeError } = await authStore.finalizeOAuth(session.access_token)
      if (exchangeError) {
        message.value = exchangeError.message
        setTimeout(() => router.replace('/login'), 2000)
        return
      }

      message.value = 'Signed in successfully! Redirecting...'
      setTimeout(() => router.replace('/dashboard'), 1200)
      return
    }

    message.value = 'No active session found. Redirecting to login…'
    setTimeout(() => router.replace('/login'), 2000)
  } catch (error: any) {
    message.value = error.message || 'Unable to complete authentication.'
    setTimeout(() => router.replace('/login'), 2000)
  }
})
</script>


