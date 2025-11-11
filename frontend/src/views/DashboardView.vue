<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card class="pa-6">
          <v-card-title class="text-h4 mb-4">
            Dashboard
          </v-card-title>
          <v-card-text>
            <v-alert type="success" class="mb-4">
              Welcome, {{ authStore.user?.email }}!
            </v-alert>
            <v-row>
              <v-col cols="12" md="4">
                <v-card color="primary" variant="tonal">
                  <v-card-text>
                    <div class="text-h6">User ID</div>
                    <div class="text-body-2">{{ authStore.user?.id }}</div>
                  </v-card-text>
                </v-card>
              </v-col>
              <v-col cols="12" md="4">
                <v-card color="success" variant="tonal">
                  <v-card-text>
                    <div class="text-h6">Email</div>
                    <div class="text-body-2">{{ authStore.user?.email }}</div>
                  </v-card-text>
                </v-card>
              </v-col>
              <v-col cols="12" md="4">
                <v-card color="info" variant="tonal">
                  <v-card-text>
                    <div class="text-h6">Status</div>
                    <div class="text-body-2">Authenticated</div>
                  </v-card-text>
                </v-card>
              </v-col>
            </v-row>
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

