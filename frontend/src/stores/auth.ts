import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { api } from '@/services/api'
import { supabase } from '@/services/supabase'

interface User {
  id: string
  email: string
  created_at?: string
  provider?: string
}

interface AuthResponse {
  user: User
  access_token: string
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)
  const initialized = ref(false)
  const loading = ref(false)

  const isAuthenticated = computed(() => !!user.value && !!token.value)

  const redirectUrl =
    import.meta.env.VITE_SUPABASE_REDIRECT_URL ||
    `${window.location.origin}/auth/callback`

  async function initialize() {
    try {
      const storedToken = localStorage.getItem('auth_token')
      if (storedToken) {
        token.value = storedToken
        try {
          const response = await api.get('/users/me')
          user.value = response.data
        } catch (error) {
          localStorage.removeItem('auth_token')
          token.value = null
          user.value = null
        }
      } else {
        const { data: { session } } = await supabase.auth.getSession()
        if (session?.access_token) {
          const { data, error } = await finalizeOAuth(session.access_token)
          if (error) {
            console.error('Error finalizing OAuth during init:', error.message)
            await supabase.auth.signOut()
          } else if (data) {
            user.value = data.user
          }
        }
      }
    } catch (error) {
      console.error('Error initializing auth:', error)
    } finally {
      initialized.value = true
    }
  }

  async function signUp(email: string, password: string) {
    loading.value = true
    try {
      const response = await api.post<AuthResponse | { user: User | null; message: string }>('/auth/register', {
        email,
        password,
      })

      if ('access_token' in response.data && response.data.access_token) {
        token.value = response.data.access_token
        user.value = response.data.user
        localStorage.setItem('auth_token', response.data.access_token)
        return { data: response.data, error: null }
      }

      if ('message' in response.data) {
        return { data: response.data, error: null, requiresConfirmation: true }
      }

      return { data: response.data, error: null }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Registration failed'
      return { data: null, error: { message: errorMessage } }
    } finally {
      loading.value = false
    }
  }

  async function signIn(email: string, password: string) {
    loading.value = true
    try {
      const response = await api.post<AuthResponse>('/auth/login', {
        email,
        password,
      })

      token.value = response.data.access_token
      user.value = response.data.user
      localStorage.setItem('auth_token', response.data.access_token)

      return { data: response.data, error: null }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Login failed'
      return { data: null, error: { message: errorMessage } }
    } finally {
      loading.value = false
    }
  }

  async function signInWithGoogle() {
    loading.value = true
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          skipBrowserRedirect: false,
        },
      })

      return { error: error ? { message: error.message } : null }
    } catch (error: any) {
      return { error: { message: error.message || 'Google sign-in failed' } }
    } finally {
      loading.value = false
    }
  }

  async function finalizeOAuth(accessToken: string) {
    try {
      const response = await api.post<AuthResponse>('/auth/exchange', {
        access_token: accessToken,
      })

      token.value = response.data.access_token
      user.value = response.data.user
      localStorage.setItem('auth_token', response.data.access_token)

      return { data: response.data, error: null }
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || 'OAuth exchange failed'
      return { data: null, error: { message } }
    }
  }

  async function signOut() {
    loading.value = true
    try {
      await supabase.auth.signOut()
      user.value = null
      token.value = null
      localStorage.removeItem('auth_token')
    } catch (error) {
      console.error('Error signing out:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  return {
    user,
    token,
    initialized,
    loading,
    isAuthenticated,
    initialize,
    signUp,
    signIn,
    signInWithGoogle,
    finalizeOAuth,
    signOut,
  }
})

