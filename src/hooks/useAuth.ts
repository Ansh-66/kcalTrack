import { useCallback } from 'react'
import { signInWithPopup, signOut, type AuthError } from 'firebase/auth'
import { auth, googleProvider } from '../firebase'
import { useAuthStore } from '../store/authStore'

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  'auth/popup-blocked':
    'Popup was blocked by your browser. Please allow popups for this site and try again.',
  'auth/popup-closed-by-user': 'Sign-in was cancelled.',
  'auth/unauthorized-domain':
    'This domain is not authorised for Google sign-in. Add it in Firebase Console → Authentication → Settings → Authorised domains.',
  'auth/operation-not-allowed':
    'Google sign-in is not enabled. Enable it in Firebase Console → Authentication → Sign-in method.',
  'auth/network-request-failed':
    'Network error. Check your internet connection and try again.',
  'auth/cancelled-popup-request': 'Sign-in was cancelled.',
}

export function useAuth() {
  const { user, loading } = useAuthStore()

  const signIn = useCallback(async () => {
    try {
      await signInWithPopup(auth, googleProvider)
    } catch (err) {
      const code = (err as AuthError).code
      const message = AUTH_ERROR_MESSAGES[code] ?? `Sign-in failed (${code ?? 'unknown error'}).`
      throw new Error(message)
    }
  }, [])

  const signOutUser = useCallback(async () => {
    await signOut(auth)
  }, [])

  return { user, loading, signIn, signOut: signOutUser }
}
