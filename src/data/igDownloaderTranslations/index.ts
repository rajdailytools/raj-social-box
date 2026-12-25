import { IgDownloaderTranslation, IgLanguageCode } from './types';
import { enTranslation } from './en';
import { hiTranslation } from './hi';
import { esTranslation } from './es';
import { frTranslation } from './fr';
import { ptTranslation } from './pt';
import { deTranslation } from './de';
import { arTranslation } from './ar';

export * from './types';

export const IG_DOWNLOADER_TRANSLATIONS: Record<IgLanguageCode, IgDownloaderTranslation> = {
  en: enTranslation,
  hi: hiTranslation,
  es: esTranslation,
  fr: frTranslation,
  pt: ptTranslation,
  de: deTranslation,
  ar: arTranslation,
};

export function getIgDownloaderTranslation(code: string | null | undefined): IgDownloaderTranslation {
  if (code && code in IG_DOWNLOADER_TRANSLATIONS) {
    return IG_DOWNLOADER_TRANSLATIONS[code as IgLanguageCode];
  }
  return enTranslation;
}
