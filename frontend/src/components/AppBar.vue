<template>
  <v-app-bar color="primary" prominent>
    <v-app-bar-nav-icon
      variant="text"
      @click.stop="drawer = !drawer"
    ></v-app-bar-nav-icon>

    <v-toolbar-title>VibeCode</v-toolbar-title>

    <v-spacer></v-spacer>

    <v-btn
      v-if="!authStore.isAuthenticated"
      variant="text"
      to="/login"
    >
      Login
    </v-btn>
    <v-btn
      v-if="!authStore.isAuthenticated"
      variant="text"
      to="/register"
    >
      Register
    </v-btn>
    <v-btn
      v-if="authStore.isAuthenticated"
      variant="text"
      to="/dashboard"
    >
      Dashboard
    </v-btn>
    <v-btn
      v-if="authStore.isAuthenticated"
      variant="text"
      @click="handleSignOut"
    >
      Logout
    </v-btn>
  </v-app-bar>

  <v-navigation-drawer
    v-model="drawer"
    location="left"
    temporary
  >
    <v-list>
      <v-list-item
        prepend-icon="mdi-home"
        title="Home"
        to="/"
        @click="drawer = false"
      ></v-list-item>
      <v-list-item
        v-if="authStore.isAuthenticated"
        prepend-icon="mdi-view-dashboard"
        title="Dashboard"
        to="/dashboard"
        @click="drawer = false"
      ></v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const drawer = ref(false)
const router = useRouter()
const authStore = useAuthStore()

const handleSignOut = async () => {
  try {
    await authStore.signOut()
    router.push('/')
  } catch (error) {
    console.error('Error signing out:', error)
  }
}
</script>

