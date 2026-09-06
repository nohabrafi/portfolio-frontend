import i18n from "i18next";
import {initReactI18next} from "react-i18next";
import LanguageDetector from 'i18next-browser-languagedetector';

import en from "@/locales/en/translation.json";
import de from "@/locales/de/translation.json";
import hu from "@/locales/hu/translation.json";


i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            en: {translation: en},
            de: {translation: de},
            hu: {translation: hu}
        },
        fallbackLng: "en",
        interpolation: {
            escapeValue: false // react already safes from xss => https://www.i18next.com/translation-function/interpolation#unescape
        },
        detection: {
            order: ['localStorage', 'navigator'],  // check localStorage first, then browser
            caches: ['localStorage'],              // persist the user's choice here
        }
    });
