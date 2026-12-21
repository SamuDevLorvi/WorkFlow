// Variables de entorno de la app. Los valores se definen en el archivo .env
// (ver .env.example). Vite solo expone las que empiezan por VITE_.
export const env = {
  holidaysApiUrl: import.meta.env.VITE_HOLIDAYS_API_URL,
  holidaysCountry: import.meta.env.VITE_HOLIDAYS_COUNTRY,
  holidaysRegion: import.meta.env.VITE_HOLIDAYS_REGION,
  avatarApiUrl: import.meta.env.VITE_AVATAR_API_URL,
  avatarStyle: import.meta.env.VITE_AVATAR_STYLE,
}
