import { cafe } from '../data/cafe'

export const whatsappUrl = (message) =>
  `https://wa.me/${cafe.whatsapp}?text=${encodeURIComponent(message)}`

export const directionsUrl = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    cafe.mapQuery,
  )}`

export const telUrl = () => `tel:${cafe.phone.replace(/\s/g, '')}`