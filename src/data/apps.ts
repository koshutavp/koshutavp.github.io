export type AppCategory = 'all' | 'smartphones' | 'games' | 'tv';

export interface AppLanguage {
  code: string;
  label: string;
}

export interface AndroidAppItem {
  id: string;
  index: string;
  category: Exclude<AppCategory, 'all'>;
  categoryLabel: string;
  platformLabel: string;
  statusLabel: string;
  isUpcoming: boolean;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  languages: AppLanguage[];
  bannerSrc: string;
  bannerAlt: string;
  fallbackTone: string;
  playStoreUrl: string;
  playStoreCta: string;
  privacyUrl: string;
  packageId: string;
}

export const DEVELOPER_EMAIL = 'koshutavp@gmail.com';
export const DONATE_URL = 'https://donatello.to/kvp';

export const APP_FILTERS: { id: AppCategory; label: string }[] = [
  { id: 'all', label: 'Усі додатки' },
  { id: 'smartphones', label: 'Смартфони' },
  { id: 'games', label: 'Ігри' },
  { id: 'tv', label: 'Android TV' },
];

const FULL_LANGUAGE_LIST: AppLanguage[] = [
  { code: 'ua', label: 'Українська' },
  { code: 'en', label: 'Англійська' },
  { code: 'bg', label: 'Болгарська' },
  { code: 'hi', label: 'Гінді' },
  { code: 'el', label: 'Грецька' },
  { code: 'da', label: 'Данська' },
  { code: 'id / in', label: 'Індонезійська' },
  { code: 'es', label: 'Іспанська' },
  { code: 'it', label: 'Італійська' },
  { code: 'zh-rTW', label: 'Китайська (трад.)' },
  { code: 'ko', label: 'Корейська' },
  { code: 'nl', label: 'Нідерландська' },
  { code: 'de', label: 'Німецька' },
  { code: 'nb-rNO', label: 'Норвезька' },
  { code: 'pl', label: 'Польська' },
  { code: 'pt', label: 'Португальська' },
  { code: 'ru', label: 'Російська' },
  { code: 'ro', label: 'Румунська' },
  { code: 'sr', label: 'Сербська' },
  { code: 'sk', label: 'Словацька' },
  { code: 'sl', label: 'Словенська' },
  { code: 'sw', label: 'Суахілі' },
  { code: 'tr', label: 'Турецька' },
  { code: 'hu', label: 'Угорська' },
  { code: 'fi', label: 'Фінська' },
  { code: 'fr', label: 'Французька' },
  { code: 'hr', label: 'Хорватська' },
  { code: 'cs', label: 'Чеська' },
  { code: 'sv', label: 'Шведська' },
  { code: 'ja', label: 'Японська' },
];

const QUIZ_LANGUAGE_LIST: AppLanguage[] = [
  { code: 'ua', label: 'Українська' },
  { code: 'en', label: 'Англійська' },
  { code: 'de', label: 'Німецька' },
  { code: 'pl', label: 'Польська' },
  { code: 'pt', label: 'Португальська' },
  { code: 'ru', label: 'Російська' },
];

export const ANDROID_APPS: AndroidAppItem[] = [
  {
    id: 'kvp-launcher',
    index: '01',
    category: 'smartphones',
    categoryLabel: 'Персоналізація',
    platformLabel: 'Android',
    statusLabel: 'Доступно в Google Play',
    isUpcoming: false,
    title: 'Лаунчер для літніх людей',
    subtitle: 'Interface for the Elderly — KVP Launcher',
    description:
      'Спрощена, надійна та інтуїтивно зрозуміла оболонка для Android, яка перетворює будь-який сучасний пристрій на зручний бабкофон. Додаток створено спеціально для користувачів похилого віку, людей із порушенням зору та всіх, кому важко орієнтуватися у стандартних заплутаних інтерфейсах смартфонів.',
    highlights: [
      'Великі контрастні кнопки для дзвінків, повідомлень і головних програм',
      'Зрозуміла навігація без зайвих меню та дрібних елементів',
      'Комфортний інтерфейс для людей із порушенням зору',
    ],
    languages: FULL_LANGUAGE_LIST,
    bannerSrc: '/src/assets/images/banner_kvp_launcher_1798384821254.jpg',
    bannerAlt: 'Смартфон із великими контрастними плитками лаунчера для літніх людей',
    fallbackTone: 'from-[#1E3A8A] via-[#2563EB] to-[#0F172A]',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.koshuta.interfacefortheelderly',
    playStoreCta: 'Завантажити в Google Play',
    privacyUrl: 'https://koshutavp.github.io/kvp-launcher-privacy/uk/index.html',
    packageId: 'com.koshuta.interfacefortheelderly',
  },
  {
    id: 'true-or-fake',
    index: '02',
    category: 'games',
    categoryLabel: 'Вікторина',
    platformLabel: 'Android',
    statusLabel: 'Доступно в Google Play',
    isUpcoming: false,
    title: 'Правда чи Фейк: Гра Вікторина',
    subtitle: 'True or Fake',
    description:
      'Ви готові дізнатися, що насправді правда, а що — вправний фейк? Ласкаво просимо у True or Fake — захопливу інтелектуальну вікторину українською мовою, яка перевірить вашу ерудицію, логічне мислення та загальні знання. Це не просто звичайна гра з питаннями, а справжній виклик для вашого мозку, де кожен факт стає відкриттям!',
    highlights: [
      'Інтелектуальні запитання українською мовою',
      'Тренування ерудиції, уважності та критичного мислення',
      'Швидкий і зручний формат гри для коротких пауз',
    ],
    languages: QUIZ_LANGUAGE_LIST,
    bannerSrc: '/src/assets/images/banner_true_or_fake_1798384821961.jpg',
    bannerAlt: 'Ілюстрація гри вікторини Правда чи Фейк із двома картками вибору',
    fallbackTone: 'from-[#0F172A] via-[#1E3A8A] to-[#B45309]',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.koshuta.trueorfake',
    playStoreCta: 'Завантажити в Google Play',
    privacyUrl: 'https://koshutavp.github.io/kvp/TrueOrFake-privacy.html',
    packageId: 'com.koshuta.trueorfake',
  },
  {
    id: 'smart-wifi-tray',
    index: '03',
    category: 'tv',
    categoryLabel: 'Утиліти',
    platformLabel: 'Android TV і проектори',
    statusLabel: "Скоро з'явиться в Play Market",
    isUpcoming: true,
    title: 'Smart Wi-Fi - TV & Projector',
    subtitle: 'Контроль мережі поверх усіх вікон',
    description:
      'Зручний інструмент для миттєвого контролю та «гарячого» перемикання Wi-Fi поверх усіх вікон на Android TV, медіаприставках і проекторах. Попереджає про втрату сигналу, дозволяє перезапустити адаптер чи змінити мережу пультом без закриття плеєра та підтримує кастомізацію іконки.',
    highlights: [
      'Сповіщення про втрату сигналу та швидке перемикання мережі',
      'Керування пультом без закриття активного відеоплеєра',
      'Перезапуск адаптера та налаштування вигляду іконки',
    ],
    languages: FULL_LANGUAGE_LIST,
    bannerSrc: '/src/assets/images/banner_smart_wifi_tv_1798384822284.jpg',
    bannerAlt: 'Смарт-телевізор і проектор із візуальним індикатором Wi-Fi сигналу',
    fallbackTone: 'from-[#0F172A] via-[#1E293B] to-[#1D4ED8]',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.kvp.smart_wifi_tray',
    playStoreCta: 'Сторінка в Google Play',
    privacyUrl: 'https://koshutavp.github.io/kvp/smart-wifi-tray-privacy/',
    packageId: 'com.kvp.smart_wifi_tray',
  },
];

export const PRINCIPLES = [
  {
    number: '01',
    title: 'Зрозуміло з першого дотику',
    text: 'Кожен додаток проєктується без перевантажених меню — від великих кнопок для літніх користувачів до керування пультом на телевізорі.',
  },
  {
    number: '02',
    title: 'Українська мова в основі',
    text: 'Зрозумілі формулювання, продумана типографіка та контент, створений насамперед для зручного щоденного користування українською.',
  },
  {
    number: '03',
    title: 'Прозорість і відкритий діалог',
    text: 'Усі програми мають опубліковану політику конфіденційності та прямий канал зворотного зв’язку з розробником щодо ідей і покращень.',
  },
];
