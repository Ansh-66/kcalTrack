import { useCallback, useState } from 'react'
import { useProfileStore } from '../store/profileStore'

export function useNotifications() {
  const { profile } = useProfileStore()
  const [permissionState, setPermissionState] = useState<NotificationPermission>(
    typeof Notification !== 'undefined' ? Notification.permission : 'default'
  )

  const enableNotifications = useCallback(async (): Promise<{ success: boolean; blocked: boolean }> => {
    if (typeof Notification === 'undefined') return { success: false, blocked: false }
    const permission = await Notification.requestPermission()
    setPermissionState(permission)
    if (permission !== 'granted') return { success: false, blocked: true }
    return { success: true, blocked: false }
  }, [])

  const disableNotifications = useCallback(async (): Promise<void> => {
    setPermissionState(
      typeof Notification !== 'undefined' ? Notification.permission : 'default'
    )
  }, [])

  return {
    notificationEnabled: profile?.notificationEnabled ?? false,
    notificationTime: profile?.notificationTime ?? '08:00',
    permissionState,
    enableNotifications,
    disableNotifications,
  }
}
