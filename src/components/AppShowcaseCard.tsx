import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Globe,
  Heart,
  HelpCircle,
  Mail,
  Smartphone,
  Tv,
} from 'lucide-react';
import type { AndroidAppItem } from '../data/apps';
import { DONATE_URL } from '../data/apps';

interface AppShowcaseCardProps {
  app: AndroidAppItem;
  reversed?: boolean;
  onFeedbackForApp: (appTitle: string) => void;
}

export function AppShowcaseCard({
  app,
  reversed = false,
  onFeedbackForApp,
}: AppShowcaseCardProps) {
  const [imageError, setImageError] = useState(false);
  const [languagesExpanded, setLanguagesExpanded] = useState(false);

  const hasManyLanguages = app.languages.length > 8;
  const previewLanguages = app.languages.slice(0, 6);
  const languagesPanelId = `${app.id}-languages`;

  const FallbackIcon =
    app.category === 'tv' ? Tv : app.category === 'games' ? HelpCircle : Smartphone;

  return (
    <article
      id={app.id}
      className="grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-slate-200/90 bg-white lg:grid-cols-12"
    >
      <div
        className={`relative aspect-video w-full overflow-hidden bg-slate-900 lg:col-span-6 lg:aspect-auto lg:min-h-[380px] ${
          reversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        {!imageError ? (
          <img
            src={app.bannerSrc}
            alt={app.bannerAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
          />
        ) : (
          <div
            className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br p-8 text-center text-white ${app.fallbackTone}`}
          >
            <FallbackIcon className="h-12 w-12 opacity-90" />
            <span className="font-display text-xl font-bold tracking-tight">
              {app.title}
            </span>
          </div>
        )}
      </div>

      <div
        className={`flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-6 lg:p-10 ${
          reversed ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
            <span className="tabular-nums text-slate-900 font-semibold">{app.index}</span>
            <span aria-hidden="true">·</span>
            <span>{app.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{app.platformLabel}</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                app.isUpcoming
                  ? 'font-semibold text-[#B45309]'
                  : 'font-semibold text-[#1E40AF]'
              }
            >
              {app.statusLabel}
            </span>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-[1.75rem] leading-tight [text-wrap:balance]">
              {app.title}
            </h3>
            <p className="text-sm font-medium text-slate-500">{app.subtitle}</p>
          </div>

          <p className="text-[0.975rem] leading-relaxed text-slate-600 max-w-[60ch]">
            {app.description}
          </p>

          <ul className="space-y-2 pt-1">
            {app.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-snug text-slate-700"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1E40AF]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="border-t border-slate-100 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Globe className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                <span>
                  Доступні мови{' '}
                  <span className="font-normal text-slate-500 tabular-nums">
                    ({app.languages.length})
                  </span>
                </span>
              </div>

              {hasManyLanguages && (
                <button
                  type="button"
                  aria-expanded={languagesExpanded}
                  aria-controls={languagesPanelId}
                  onClick={() => setLanguagesExpanded((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] transition-colors hover:text-[#1D4ED8] cursor-pointer whitespace-nowrap"
                >
                  <span>{languagesExpanded ? 'Згорнути список' : 'Показати всі мови'}</span>
                  {languagesExpanded ? (
                    <ChevronUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                </button>
              )}
            </div>

            {!hasManyLanguages || !languagesExpanded ? (
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {(hasManyLanguages ? previewLanguages : app.languages).map((lang, index, arr) => (
                  <span key={lang.code}>
                    {lang.label}
                    {index < arr.length - 1 ? ', ' : hasManyLanguages ? ' та інші' : ''}
                  </span>
                ))}
              </p>
            ) : (
              <ul
                id={languagesPanelId}
                className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-700 sm:grid-cols-3"
              >
                {app.languages.map((lang) => (
                  <li key={lang.code} className="truncate leading-snug">
                    <span className="font-medium text-slate-800">{lang.label}</span>{' '}
                    <span className="text-slate-400">{lang.code}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="space-y-4 border-t border-slate-100 pt-5">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={app.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1E40AF] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1D4ED8]"
            >
              <span>{app.playStoreCta}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-amber-300 bg-amber-50/70 px-4 py-2.5 text-sm font-semibold text-[#92400E] whitespace-nowrap transition-colors duration-150 hover:bg-amber-100"
            >
              <Heart className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Підтримати</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm text-slate-500">
            <button
              type="button"
              onClick={() => onFeedbackForApp(app.title)}
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#1E40AF] hover:decoration-[#1E40AF] cursor-pointer whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Зворотний зв’язок щодо додатка</span>
            </button>

            <a
              href={app.privacyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-500 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-slate-900 whitespace-nowrap"
            >
              Політика конфіденційності
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
