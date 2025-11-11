<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card class="pa-6">
          <v-card-title class="text-h4 text-center mb-4">
            Register
          </v-card-title>
          <v-card-text>
            <v-form @submit.prevent="handleRegister">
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

              <v-text-field
                v-model="confirmPassword"
                label="Confirm Password"
                type="password"
                prepend-inner-icon="mdi-lock-check"
                variant="outlined"
                :rules="confirmPasswordRules"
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

              <v-alert
                v-if="success"
                type="success"
                class="mb-4"
                dismissible
                @click:close="success = ''"
              >
                {{ success }}
              </v-alert>

              <v-btn
                type="submit"
                color="primary"
                size="large"
                block
                :loading="authStore.loading"
                class="mb-4"
              >
                Register
              </v-btn>

              <div class="text-center">
                <router-link to="/login" class="text-decoration-none">
                  Already have an account? Login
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
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const error = ref('')
const success = ref('')

const emailRules = [
  (v: string) => !!v || 'Email is required',
  (v: string) => /.+@.+\..+/.test(v) || 'Email must be valid',
]

const passwordRules = [
  (v: string) => !!v || 'Password is required',
  (v: string) => (v && v.length >= 6) || 'Password must be at least 6 characters',
]

const confirmPasswordRules = [
  (v: string) => !!v || 'Please confirm your password',
  (v: string) => v === password.value || 'Passwords do not match',
]

const handleRegister = async () => {
    error.value = ''
    success.value = ''
    try {
      const result = await authStore.signUp(email.value, password.value)
      if (result.error) {
        error.value = result.error.message
      } else if (result.data && 'requiresConfirmation' in result && result.requiresConfirmation) {
        success.value = 'Registration successful! Please check your email to verify your account.'
      } else if (result.data && 'access_token' in result.data) {
        success.value = 'Registration successful! Redirecting...'
        setTimeout(() => {
          router.push('/dashboard')
        }, 1500)
      }
    } catch (err: any) {
      error.value = err.message || 'An error occurred during registration'
    }
  }
</script>

