import { CalendarClock, CalendarCheck, CalendarDays } from 'lucide-react'
import StatCard from './StatCard'

export default function ImmunizationStats({ upcoming, past, thisWeek }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      <StatCard icon={CalendarClock} label="Akan datang" value={upcoming} tone="info" />
      <StatCard icon={CalendarDays} label="7 hari ke depan" value={thisWeek} tone="warning" />
      <StatCard icon={CalendarCheck} label="Selesai" value={past} tone="primary" />
    </div>
  )
}