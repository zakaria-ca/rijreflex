// Vite kiest tijdens het bouwen welke ingang en functies beschikbaar zijn.
export const pages = import.meta.env.MODE === 'pages'
export const hosted = import.meta.env.MODE === 'sites'
export const schoolUrl = import.meta.env.VITE_LEEROMGEVING || ''
