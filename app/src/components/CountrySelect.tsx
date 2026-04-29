import { useEffect, useRef, useState } from 'react';
import { countries, type Country } from '../lib/countries';

interface Props {
  value: Country;
  onChange: (c: Country) => void;
}

export function CountrySelect({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const onDocClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    requestAnimationFrame(() => searchRef.current?.focus());
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const filtered = query
    ? countries.filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.dial.includes(query) ||
          c.code.toLowerCase().includes(query.toLowerCase()),
      )
    : countries;

  return (
    <div className="country-select" ref={rootRef}>
      <button
        type="button"
        className="country-select__toggle"
        onClick={() => setOpen((o) => !o)}
        aria-label={`Страна: ${value.name}, ${value.dial}. Изменить`}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span
          className="country-flag"
          dangerouslySetInnerHTML={{ __html: value.flag }}
          aria-hidden="true"
        />
        <span className="country-select__chevron" aria-hidden="true">
          <svg viewBox="0 0 8 5" fill="none">
            <path
              d="M1 1L4 4L7 1"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      {open && (
        <div className="country-select__dropdown" role="listbox">
          <div className="country-select__search">
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск страны"
              aria-label="Поиск страны"
            />
          </div>
          <div className="country-select__list">
            {filtered.length === 0 && (
              <div className="country-select__empty">Ничего не найдено</div>
            )}
            {filtered.map((c) => (
              <button
                type="button"
                key={c.code}
                className={`country-select__item ${c.code === value.code ? 'country-select__item--active' : ''}`}
                role="option"
                aria-selected={c.code === value.code}
                onClick={() => {
                  onChange(c);
                  setOpen(false);
                }}
              >
                <span
                  className="country-flag"
                  dangerouslySetInnerHTML={{ __html: c.flag }}
                  aria-hidden="true"
                />
                <span className="country-select__name">{c.name}</span>
                <span className="country-select__dial">{c.dial}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
