import { type FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Heart, Mail, Send } from 'lucide-react';
import { ANDROID_APPS, DEVELOPER_EMAIL, DONATE_URL } from '../data/apps';

interface FeedbackSectionProps {
  selectedTopic: string;
  onTopicChange: (topic: string) => void;
  onNotify: (message: string) => void;
}

const GENERAL_TOPIC = 'Загальне питання або пропозиція';

export function FeedbackSection({
  selectedTopic,
  onTopicChange,
  onNotify,
}: FeedbackSectionProps) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  useEffect(() => {
    setPreparedMailto(null);
  }, [selectedTopic, name, message]);

  const topics = [GENERAL_TOPIC, ...ANDROID_APPS.map((app) => app.title)];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_EMAIL);
      setCopiedEmail(true);
      onNotify(`Адресу ${DEVELOPER_EMAIL} скопійовано.`);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      onNotify(`Скопіюйте адресу вручну: ${DEVELOPER_EMAIL}`);
    }
  };

  const buildMailtoUrl = () => {
    const subject = `Зворотний зв’язок: ${selectedTopic}`;
    const bodyLines = [
      name.trim() ? `Ім’я: ${name.trim()}` : null,
      `Тема / додаток: ${selectedTopic}`,
      '',
      message.trim(),
    ].filter((line): line is string => line !== null);

    return `mailto:${DEVELOPER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      bodyLines.join('\n')
    )}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!message.trim()) {
      setError('Будь ласка, напишіть короткий текст повідомлення або запитання.');
      return;
    }

    setError('');
    const mailtoUrl = buildMailtoUrl();
    setPreparedMailto(mailtoUrl);
    onNotify('Лист готовий до надсилання у вашому поштовому клієнті.');

    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    const text = [
      `Кому: ${DEVELOPER_EMAIL}`,
      `Тема: ${selectedTopic}`,
      name.trim() ? `Від: ${name.trim()}` : null,
      '',
      message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      onNotify('Текст листа скопійовано в буфер обміну.');
    } catch {
      onNotify('Не вдалося автоматично скопіювати текст.');
    }
  };

  return (
    <section
      id="feedback"
      className="bg-[#0F1D3D] py-16 text-slate-100 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          <div id="support" className="scroll-mt-24 space-y-8 lg:col-span-5">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-amber-300">
                Зворотний зв’язок та підтримка
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                Маєте ідею, відгук або знайшли помилку?
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                Напишіть напряму розробнику — пропозиції користувачів допомагають покращувати
                додатки та швидше додавати потрібні функції в наступних оновленнях.
              </p>
            </div>

            <div className="space-y-3 border-t border-white/15 pt-6">
              <p className="text-xs font-medium text-slate-300">
                Електронна пошта для зв’язку
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${DEVELOPER_EMAIL}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#0F1D3D] transition-colors hover:bg-slate-100 whitespace-nowrap"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{DEVELOPER_EMAIL}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/15 cursor-pointer whitespace-nowrap"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                      <span>Скопійовано</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Копіювати</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-3 rounded-xl border border-white/15 bg-white/5 p-6">
              <h3 className="font-display text-lg font-bold text-white">
                Підтримати розвиток KVP Apps
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Якщо наші додатки стали вам у пригоді, ви можете добровільно підтримати подальшу
                розробку нових функцій та релізів на Donatello.
              </p>
              <a
                href={DONATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-5 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-[#D97706] whitespace-nowrap"
              >
                <Heart className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Підтримати донатом</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-2xl border border-white/15 bg-white p-6 text-slate-900 sm:p-8"
            >
              <div className="space-y-1">
                <h3 className="font-display text-xl font-bold text-slate-950">
                  Швидке повідомлення розробнику
                </h3>
                <p className="text-sm text-slate-600">
                  Форма сформує лист для адреси <span className="font-semibold text-slate-900">{DEVELOPER_EMAIL}</span> у вашому поштовому додатку.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="feedback-topic"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Про який додаток йдеться
                  </label>
                  <select
                    id="feedback-topic"
                    value={selectedTopic}
                    onChange={(event) => onTopicChange(event.target.value)}
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors focus:border-[#1E40AF] focus:outline-none"
                  >
                    {topics.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="feedback-name"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Ваше ім’я <span className="font-normal text-slate-500">(необов’язково)</span>
                  </label>
                  <input
                    id="feedback-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Наприклад, Олександр"
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1E40AF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="feedback-message"
                  className="block text-sm font-semibold text-slate-800"
                >
                  Повідомлення
                </label>
                <textarea
                  id="feedback-message"
                  rows={5}
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Опишіть ваше запитання, побажання або проблему з роботою додатка..."
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'feedback-error' : undefined}
                  className={`w-full resize-y rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none ${
                    error
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-slate-300 focus:border-[#1E40AF]'
                  }`}
                />
                {error && (
                  <p id="feedback-error" role="alert" className="text-sm font-medium text-red-600">
                    {error}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1E40AF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer whitespace-nowrap"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Відкрити лист у пошті</span>
                </button>

                {message.trim() && (
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                  >
                    <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Копіювати текст</span>
                  </button>
                )}
              </div>

              {preparedMailto && (
                <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-slate-800">
                  Лист підготовлено. Якщо поштова програма не відкрилася автоматично,{' '}
                  <a
                    href={preparedMailto}
                    className="font-semibold text-[#1E40AF] underline underline-offset-2"
                  >
                    натисніть тут
                  </a>{' '}
                  або скопіюйте текст і надішліть його на{' '}
                  <span className="font-semibold">{DEVELOPER_EMAIL}</span>.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
