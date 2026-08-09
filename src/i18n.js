// src/i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Importamos los diccionarios
import esTranslation from './locales/es.json';
import enTranslation from './locales/en.json';
import itTranslation from './locales/it.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      es: { translation: esTranslation },
      en: { translation: enTranslation },
      it: { translation: itTranslation }
    },
    lng: 'es', // Idioma por defecto al entrar a la web
    fallbackLng: 'en', // Si falla algo, usa inglés
    interpolation: {
      escapeValue: false // React ya nos protege de ataques XSS
    }
  });

export default i18n;