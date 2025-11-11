<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="8">
        <v-card class="pa-8">
          <v-card-title class="text-h3 text-center mb-4">
            Welcome to Template
          </v-card-title>
          <v-card-subtitle class="text-h6 text-center mb-6">
            Vue.js + NestJS + Supabase Boilerplate
          </v-card-subtitle>
          <v-card-text class="text-center">
            <p class="text-body-1 mb-4">
              A modern full-stack boilerplate application featuring Vue 3 with Vuetify,
              NestJS backend, and Supabase integration.
            </p>
            <v-btn
              v-if="!authStore.isAuthenticated"
              color="primary"
              size="large"
              to="/login"
              class="mr-4"
            >
              Get Started
            </v-btn>
            <v-btn
              v-if="authStore.isAuthenticated"
              color="primary"
              size="large"
              to="/dashboard"
            >
              Go to Dashboard
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>

