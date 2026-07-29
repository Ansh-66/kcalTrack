import { useState } from 'react'
import { format, parseISO } from 'date-fns'
import { MobileHeader } from '../components/layout/MobileHeader'
import { PageHeader } from '../components/layout/PageHeader'
import { Icon } from '../components/ui/Icon'
import { Segmented } from '../components/ui/Segmented'
import { Sheet } from '../components/ui/Sheet'
import { CalendarView } from '../components/history/CalendarView'
import { ListView } from '../components/history/ListView'
import { DayDetailModal } from '../components/history/DayDetailModal'
import { useProfileStore } from '../store/profileStore'
import { useLogStore } from '../store/logStore'
import { useViewport } from '../hooks/useViewport'

type ViewMode = 'calendar' | 'list'

const VIEW_OPTIONS_ICON = [
  { value: 'calendar', icon: <Icon name="calendar" size={14} /> },
  { value: 'list',     icon: <Icon name="list" size={14} /> },
]

const VIEW_OPTIONS_LABELED = [
  { value: 'calendar', label: 'Calendar', icon: <Icon name="calendar" size={14} /> },
  { value: 'list',     label: 'List',     icon: <Icon name="list" size={14} /> },
]

export function HistoryPage() {
  const profile = useProfileStore((s) => s.profile)
  const { recentLogs } = useLogStore()
  const { isMobile, isDesktop } = useViewport()

  const [view, setView] = useState<ViewMode>('calendar')
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const goal = profile?.dailyGoalKcal ?? 2000
  const selectedLog = selectedDate ? recentLogs.find((l) => l.date === selectedDate) ?? null : null

  function handleSelectDate(date: string) {
    setSelectedDate(date)
  }

  const sheetTitle = selectedLog
    ? format(parseISO(selectedLog.date), 'EEEE, MMMM d')
    : ''

  return (
    <div className="page-in" style={{ paddingBottom: 120 }}>
      {isMobile && (
        <MobileHeader
          title="History"
          subtitle="Last 30 days"
          right={
            <Segmented
              value={view}
              onChange={(v) => setView(v as ViewMode)}
              options={VIEW_OPTIONS_ICON}
            />
          }
        />
      )}

      <div style={{ padding: isMobile ? '20px' : '0', maxWidth: 1040, margin: '0 auto' }}>
        {!isMobile && (
          <PageHeader
            title="History"
            subtitle="Review past days and patterns"
            actions={
              <Segmented
                value={view}
                onChange={(v) => setView(v as ViewMode)}
                options={VIEW_OPTIONS_LABELED}
              />
            }
          />
        )}

        <div style={{
          display: 'grid',
          gridTemplateColumns: isDesktop ? '1.5fr 1fr' : '1fr',
          gap: 20,
          alignItems: 'start',
        }}>
          <div>
            {view === 'calendar' ? (
              <CalendarView
                logs={recentLogs}
                goal={goal}
                selectedDate={selectedDate}
                onSelectDate={handleSelectDate}
              />
            ) : (
              <ListView
                logs={recentLogs}
                goal={goal}
                selectedDate={selectedDate}
                onSelectDate={handleSelectDate}
              />
            )}
          </div>

          {isDesktop && selectedLog && (
            <div style={{ position: 'sticky', top: 20, alignSelf: 'start' }}>
              <DayDetailModal
                log={selectedLog}
                goal={goal}
                onClose={() => setSelectedDate(null)}
                inline
              />
            </div>
          )}
        </div>
      </div>

      {!isDesktop && selectedLog && (
        <Sheet
          open={!!selectedLog}
          onClose={() => setSelectedDate(null)}
          title={sheetTitle}
        >
          <div style={{ padding: '0 20px 24px' }}>
            <DayDetailModal
              log={selectedLog}
              goal={goal}
              onClose={() => setSelectedDate(null)}
              inline
            />
          </div>
        </Sheet>
      )}
    </div>
  )
}
