<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card class="pa-6">
          <v-card-title class="text-h4 text-center mb-4">
            Login
          </v-card-title>
          <v-card-text>
            <v-form @submit.prevent="handleLogin">
              <v-text-field
                v-model="email"
                label="Email"
                type="email"
                prepend-inner-icon="mdi-email"
                variant="outlined"
                :rules="emailRules"
                required
                class="mb-4"
              ></v-text-field>

              <v-text-field
                v-model="password"
                label="Password"
                type="password"
                prepend-inner-icon="mdi-lock"
                variant="outlined"
                :rules="passwordRules"
                required
                class="mb-4"
              ></v-text-field>

              <v-alert
                v-if="error"
                type="error"
                class="mb-4"
                dismissible
                @click:close="error = ''"
              >
                {{ error }}
              </v-alert>

              <v-btn
                type="submit"
                color="primary"
                size="large"
                block
                :loading="authStore.loading"
                class="mb-4"
              >
                Login
              </v-btn>

              <v-divider class="my-4"></v-divider>

              <v-btn
                type="button"
                color="red-darken-1"
                size="large"
                variant="outlined"
                block
                :loading="authStore.loading"
                prepend-icon="mdi-google"
                @click="handleGoogleSignIn"
              >
                Continue with Google
              </v-btn>

              <div class="text-center">
                <router-link to="/register" class="text-decoration-none">
                  Don't have an account? Register
                </router-link>
              </div>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const error = ref('')

const emailRules = [
  (v: string) => !!v || 'Email is required',
  (v: string) => /.+@.+\..+/.test(v) || 'Email must be valid',
]

const passwordRules = [
  (v: string) => !!v || 'Password is required',
  (v: string) => (v && v.length >= 6) || 'Password must be at least 6 characters',
]

const handleLogin = async () => {
  error.value = ''
  try {
    const { error: authError } = await authStore.signIn(email.value, password.value)
    if (authError) {
      error.value = authError.message
    } else {
      const redirect = (route.query.redirect as string) || '/dashboard'
      router.push(redirect)
    }
  } catch (err: any) {
    error.value = err.message || 'An error occurred during login'
  }
}

const handleGoogleSignIn = async () => {
  error.value = ''
  const { error: googleError } = await authStore.signInWithGoogle()
  if (googleError) {
    error.value = googleError.message || 'Unable to start Google sign-in'
  } else {
    error.value = ''
  }
}
</script>

