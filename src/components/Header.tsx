import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenFeedback: () => void;
}

const NAV_LINKS = [
  { href: '#apps', label: 'Додатки' },
  { href: '#principles', label: 'Переваги' },
  { href: '#support', label: 'Підтримка' },
  { href: '#feedback', label: 'Контакти' },
];

export function Header({ onOpenFeedback }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleFeedbackClick = () => {
    setMenuOpen(false);
    onOpenFeedback();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F6F8FB]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          KVP Apps
        </a>

        <nav
          aria-label="Основна навігація"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-slate-950"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={handleFeedbackClick}
            className="whitespace-nowrap shrink-0 rounded-lg bg-[#1E40AF] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] cursor-pointer"
          >
            Зворотний зв’язок
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Закрити меню' : 'Відкрити меню'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 md:hidden cursor-pointer"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Мобільна навігація" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-800 transition-colors hover:bg-slate-100"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleFeedbackClick}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#1E40AF] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer"
            >
              Зворотний зв’язок
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
