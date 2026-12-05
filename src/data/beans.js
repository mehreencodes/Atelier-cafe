export const BASE_GRAMS = 250 // bean prices below are per 250 g
export const SIZES = [100, 250, 500, 1000] // grams
export const MAX_QTY = 10
export const GRINDS = ['Whole bean', 'Espresso', 'Filter']

export const formatSize = (grams) =>
  grams >= 1000 ? `${grams / 1000} kg` : `${grams} g`

// Price scales with weight (placeholder logic, see note below)
export const priceFor = (bean, grams, qty = 1) =>
  (bean.price * grams * qty) / BASE_GRAMS

export const beans = [
  {
    id: 'morning-blend',
    name: 'Morning Blend',
    kind: 'House blend',
    origin: 'Brazil · Colombia',
    process: 'Washed',
    roast: 'Medium',
    notes: ['milk chocolate', 'toasted hazelnut', 'brown sugar'],
    usedIn: 'Flat white, cortado',
    price: 1800,
  },
  {
    id: 'yirgacheffe',
    name: 'Yirgacheffe',
    kind: 'Single origin',
    origin: 'Ethiopia',
    process: 'Natural',
    roast: 'Light',
    notes: ['blueberry', 'jasmine', 'lemon zest'],
    usedIn: 'Cold brew tonic',
    price: 2400,
  },
  {
    id: 'midnight-roast',
    name: 'Midnight Roast',
    kind: 'House blend',
    origin: 'Sumatra · Brazil',
    process: 'Wet-hulled',
    roast: 'Dark',
    notes: ['dark cocoa', 'molasses', 'smoke'],
    usedIn: 'Iced Spanish latte',
    price: 1900,
  },
]