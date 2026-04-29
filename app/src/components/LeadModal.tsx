import { useEffect, useState } from 'react';
import { CountrySelect } from './CountrySelect';
import {
  applyMask,
  defaultCountry,
  maskLength,
  type Country,
} from '../lib/countries';

export interface LeadData {
  name: string;
  email: string;
  phoneCountry: string;
  phoneDial: string;
  phone: string;
  consentPersonal: boolean;
  consentMarketing: boolean;
}

const initial: LeadData = {
  name: '',
  email: '',
  phoneCountry: defaultCountry.code,
  phoneDial: defaultCountry.dial,
  phone: '',
  consentPersonal: false,
  consentMarketing: false,
};

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: LeadData) => void;
}

export function LeadModal({ open, onClose, onSubmit }: Props) {
  const [data, setData] = useState<LeadData>(initial);
  const [country, setCountry] = useState<Country>(defaultCountry);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const update = <K extends keyof LeadData>(key: K, value: LeadData[K]) =>
    setData((d) => ({ ...d, [key]: value }));

  const phoneDigits = data.phone.replace(/\D/g, '');
  const expectedPhoneLen = maskLength(country.mask);

  const onCountryChange = (c: Country) => {
    setCountry(c);
    setData((d) => ({
      ...d,
      phoneCountry: c.code,
      phoneDial: c.dial,
      phone: d.phone.slice(0, maskLength(c.mask)),
    }));
  };

  const isValid =
    data.name.trim() &&
    /.+@.+\..+/.test(data.email) &&
    phoneDigits.length === expectedPhoneLen &&
    data.consentPersonal;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    onSubmit(data);
  };

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        className="modal__close"
        aria-label="Закрыть"
        onClick={onClose}
      >
        <img src="assets/close.svg" alt="" />
      </button>

      <div className="modal__box modal__box--wide">
        <h2 className="modal__title" id="lead-modal-title">
          Получите расчет и мы отправим на почту гайд «7 практических рекомендаций по
          повышению эффективности ваших встреч»
        </h2>

        <form className="modal__form" onSubmit={handleSubmit} noValidate>
          <div className="modal__row">
            <div className="modal-field">
              <label className="modal-field__label">Имя*</label>
              <div className="modal-field__input">
                <input
                  type="text"
                  value={data.name}
                  onChange={(e) => update('name', e.target.value)}
                  placeholder="Имя"
                  autoComplete="given-name"
                  aria-label="Имя"
                />
              </div>
            </div>
            <div className="modal-field">
              <label className="modal-field__label">Корпоративная почта*</label>
              <div className="modal-field__input">
                <input
                  type="email"
                  value={data.email}
                  onChange={(e) => update('email', e.target.value)}
                  placeholder="example@company.ru"
                  autoComplete="email"
                  aria-label="Корпоративная почта"
                />
              </div>
            </div>
            <div className="modal-field">
              <label className="modal-field__label">Телефон*</label>
              <div className="modal-field__input modal-field__input--phone">
                <CountrySelect value={country} onChange={onCountryChange} />
                <span className="modal-field__prefix">{country.dial}</span>
                <input
                  type="tel"
                  autoComplete="tel-national"
                  placeholder={country.mask.replace(/0/g, '9')}
                  value={applyMask(phoneDigits, country.mask)}
                  onChange={(e) =>
                    update(
                      'phone',
                      e.target.value.replace(/\D/g, '').slice(0, expectedPhoneLen),
                    )
                  }
                  aria-label="Телефон"
                />
              </div>
            </div>
          </div>

          <div className="modal__consents modal__consents--inline">
            <label className="modal-consent">
              <input
                type="checkbox"
                checked={data.consentPersonal}
                onChange={(e) => update('consentPersonal', e.target.checked)}
              />
              <span className="modal-consent__box" aria-hidden="true" />
              <span className="modal-consent__text">
                Нажимая «Отправить» я предоставляю согласие на{' '}
                <a href="#">обработку персональных данных</a>
              </span>
            </label>
            <label className="modal-consent">
              <input
                type="checkbox"
                checked={data.consentMarketing}
                onChange={(e) => update('consentMarketing', e.target.checked)}
              />
              <span className="modal-consent__box" aria-hidden="true" />
              <span className="modal-consent__text">
                Я согласен на <a href="#">получение рекламы</a>
              </span>
            </label>
          </div>

          <div className="modal__footer modal__footer--reversed">
            <button
              type="submit"
              className="modal__submit modal__submit--compact"
              disabled={!isValid}
            >
              Отправить
            </button>
            <p className="modal__footer-text">
              Заполняя форму, вы соглашаетесь на обработку{' '}
              <a href="#">персональных данных</a> и получение информационных
              сообщений от группы компаний Иннотех
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
