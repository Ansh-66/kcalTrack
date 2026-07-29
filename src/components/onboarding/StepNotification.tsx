import { Button } from '../ui/Button'
import { Input } from '../ui/Input'

interface Props {
  enabled: boolean
  time: string
  permissionBlocked: boolean
  onChange: (enabled: boolean, time: string) => void
  onFinish: () => void
  onBack: () => void
  loading: boolean
}

export function StepNotification({
  enabled,
  time,
  permissionBlocked,
  onChange,
  onFinish,
  onBack,
  loading,
}: Props) {
  return (
    <div className="flex flex-col gap-5">
      <p className="text-text-secondary text-sm">
        Get a daily nudge to log your meals — optional but helpful!
      </p>

      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={() => onChange(true, time)}
          className={`flex items-center justify-between p-4 rounded-xl border transition-colors min-h-[52px]
            ${enabled ? 'border-primary bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}
        >
          <span className={`text-sm font-semibold ${enabled ? 'text-primary' : 'text-text-primary'}`}>
            🔔 Yes — remind me daily
          </span>
          <span className={`h-5 w-5 rounded-full border-2 flex items-center justify-center
            ${enabled ? 'border-primary' : 'border-gray-300'}`}>
            {enabled && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
          </span>
        </button>

        {enabled && (
          <div className="pl-4">
            <Input
              label="Reminder time"
              type="time"
              value={time}
              onChange={(e) => onChange(true, e.target.value)}
            />
          </div>
        )}

        <button
          type="button"
          onClick={() => onChange(false, time)}
          className={`flex items-center justify-between p-4 rounded-xl border transition-colors min-h-[52px]
            ${!enabled ? 'border-primary bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}
        >
          <span className={`text-sm font-semibold ${!enabled ? 'text-primary' : 'text-text-primary'}`}>
            🔕 No thanks
          </span>
          <span className={`h-5 w-5 rounded-full border-2 flex items-center justify-center
            ${!enabled ? 'border-primary' : 'border-gray-300'}`}>
            {!enabled && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
          </span>
        </button>
      </div>

      {permissionBlocked && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 text-sm text-yellow-800">
          Notifications are blocked in your browser settings. You can enable them later in Settings.
        </div>
      )}

      <div className="flex gap-3 mt-2">
        <Button variant="secondary" onClick={onBack} className="flex-1">← Back</Button>
        <Button onClick={onFinish} loading={loading} className="flex-1">
          Get Started 🎉
        </Button>
      </div>
    </div>
  )
}
