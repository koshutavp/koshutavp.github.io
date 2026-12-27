import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Heart, Mail, Share2 } from 'lucide-react';
import {
  ANDROID_APPS,
  APP_FILTERS,
  type AppCategory,
  DEVELOPER_EMAIL,
  DONATE_URL,
  PRINCIPLES,
} from './data/apps';
import { Header } from './components/Header';
import { AppShowcaseCard } from './components/AppShowcaseCard';
import { FeedbackSection } from './components/FeedbackSection';
import { Toast } from './components/Toast';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<AppCategory>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('Загальне питання або пропозиція');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const filteredApps =
    activeCategory === 'all'
      ? ANDROID_APPS
      : ANDROID_APPS.filter((app) => app.category === activeCategory);

  const scrollToFeedback = useCallback((topic?: string) => {
    if (topic) {
      setSelectedTopic(topic);
    }
    const section = document.getElementById('feedback');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: document.title,
      text: 'Огляд Android-додатків та ігор KVP Apps у Google Play.',
      url: shareUrl,
    };

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Посилання скопійовано в буфер обміну.');
    } catch {
      showToast('Не вдалося скопіювати посилання автоматично.');
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F6F8FB] text-[#0F172A]">
      <Header onOpenFeedback={() => scrollToFeedback()} />

      <main>
        {/* Hero */}
        <section className="border-b border-slate-200/80 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center space-y-6 lg:col-span-7">
                <p className="text-sm font-medium text-slate-500">
                  Android <span aria-hidden="true">·</span> Google Play Market{' '}
                  <span aria-hidden="true">·</span> Українська розробка
                </p>

                <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.6rem)] font-extrabold leading-[1.08] tracking-tight text-slate-950 [text-wrap:balance]">
                  Корисні додатки та ігри для вашого Android
                </h1>

                <p className="max-w-[58ch] text-base leading-relaxed text-slate-600 sm:text-lg">
                  Огляд авторських програм KVP Apps, створених для щоденної зручності — від
                  доступного лаунчера для літніх людей до інтелектуальної вікторини та утиліт
                  для Android TV.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#apps"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#1E40AF] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
                  >
                    <span>Переглянути додатки</span>
                    <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                  >
                    <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Поділитися</span>
                  </button>

                  <a
                    href={DONATE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-amber-300 bg-amber-50/80 px-5 py-2.5 text-sm font-semibold text-[#92400E] transition-colors hover:bg-amber-100 whitespace-nowrap"
                  >
                    <Heart className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Підтримати донатом</span>
                  </a>
                </div>
              </div>

              <aside
                aria-label="Швидкий перехід до додатків"
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F6F8FB] p-6 sm:p-8 lg:col-span-5"
              >
                <div className="space-y-1 pb-5 border-b border-slate-200">
                  <p className="text-sm font-semibold text-slate-900">Каталог KVP Apps</p>
                  <p className="text-sm text-slate-600 tabular-nums">
                    3 проекти для смартфонів, Android TV і проекторів
                  </p>
                </div>

                <ul className="divide-y divide-slate-200">
                  {ANDROID_APPS.map((app) => (
                    <li key={app.id}>
                      <a
                        href={`#${app.id}`}
                        onClick={() => setActiveCategory('all')}
                        className="group flex items-center justify-between gap-4 py-4 transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                            <span className="tabular-nums font-semibold text-slate-900">
                              {app.index}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{app.platformLabel}</span>
                          </div>
                          <p className="mt-0.5 truncate font-display text-base font-bold text-slate-900 transition-colors group-hover:text-[#1E40AF]">
                            {app.title}
                          </p>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#1E40AF]"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-slate-200 pt-4">
                  <a
                    href={`mailto:${DEVELOPER_EMAIL}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 transition-colors hover:text-[#1E40AF]"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{DEVELOPER_EMAIL}</span>
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* App Catalog */}
        <section id="apps" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
              <div className="space-y-2 max-w-2xl">
                <p className="text-sm font-semibold text-[#1E40AF]">Доступні для завантаження</p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl [text-wrap:balance]">
                  Програми та ігри в Google Play
                </h2>
                <p className="text-base text-slate-600">
                  Оберіть потрібний додаток, щоб перейти на офіційну сторінку в Google Play або
                  ознайомитися з політикою конфіденційності.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Фільтр додатків за типом"
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 self-start md:self-auto"
              >
                {APP_FILTERS.map((filter) => {
                  const isActive = activeCategory === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(filter.id)}
                      className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-[#1E40AF] text-white'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-8 lg:space-y-10">
              {filteredApps.map((app, idx) => (
                <AppShowcaseCard
                  key={app.id}
                  app={app}
                  reversed={idx % 2 === 1}
                  onFeedbackForApp={(title) => scrollToFeedback(title)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Principles */}
        <section
          id="principles"
          className="scroll-mt-20 border-t border-slate-200/80 bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-[#1E40AF]">Підхід до створення</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-[2.1rem] [text-wrap:balance]">
                Створено для реального щоденного використання
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.number}
                  className="border-t border-slate-200 pt-5 space-y-2.5"
                >
                  <p className="font-display text-sm font-bold text-[#1E40AF] tabular-nums">
                    {item.number}.
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feedback & Support */}
        <FeedbackSection
          selectedTopic={selectedTopic}
          onTopicChange={setSelectedTopic}
          onNotify={showToast}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0B152C] py-8 text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span className="font-display font-bold text-white">KVP Apps</span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span>© 2026 Всі права захищено</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <a
              href={`mailto:${DEVELOPER_EMAIL}`}
              className="transition-colors hover:text-white"
            >
              {DEVELOPER_EMAIL}
            </a>
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-amber-300 transition-colors hover:text-amber-200"
            >
              Підтримати на Donatello
            </a>
          </div>
        </div>
      </footer>

      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </div>
  );
}
