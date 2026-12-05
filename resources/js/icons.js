import { createIcons, icons } from 'lucide'

window.lucide = { icons, createIcons: (options = {}) => createIcons({ icons, ...options }) }
