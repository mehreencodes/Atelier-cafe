import { cafe } from '../data/cafe'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// Display order: Monday first
export const WEEK = [1, 2, 3, 4, 5, 6, 0]

export const dayName = (day) => DAYS[day]

export function formatHour(h) {
  const suffix = h >= 12 && h < 24 ? 'pm' : 'am'
  const hour12 = h % 12 === 0 ? 12 : h % 12
  return `${hour12}:00 ${suffix}`
}

export const getSlot = (day) => cafe.hours.find((h) => h.days.includes(day))

// Current weekday + decimal hour in the café's own timezone
export function getCafeTime(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: cafe.timeZone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now)

  const get = (type) => parts.find((p) => p.type === type)?.value
  return {
    day: DAYS.indexOf(get('weekday')),
    time: Number(get('hour')) + Number(get('minute')) / 60,
  }
}

export function getOpenStatus(now = new Date()) {
  const { day, time } = getCafeTime(now)
  const slot = getSlot(day)
  const isOpen = Boolean(slot) && time >= slot.open && time < slot.close

  return {
    isOpen,
    label: isOpen
      ? `Open now · until ${formatHour(slot.close)}`
      : 'Closed right now',
  }
}
// Café's local calendar date, as a UTC-midnight timestamp
export function getCafeDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: cafe.timeZone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(now)

  const get = (type) => Number(parts.find((p) => p.type === type)?.value)
  return Date.UTC(get('year'), get('month') - 1, get('day'))
}