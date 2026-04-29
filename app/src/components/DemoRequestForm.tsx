import { useState } from 'react';
import { CountrySelect } from './CountrySelect';
import { applyMask, defaultCountry, maskLength, type Country } from '../lib/countries';

export interface DemoLead {
  name: string;
  email: string;
  phoneCountry: string;
  phoneDial: string;
  phone: string;
  consentPersonal: boolean;
  consentMarketing: boolean;
}

const initial: DemoLead = {
  name: '',
  email: '',
  phoneCountry: defaultCountry.code,
  phoneDial: defaultCountry.dial,
  phone: '',
  consentPersonal: false,
  consentMarketing: false,
};

export function DemoRequestForm() {
  const [data, setData] = useState<DemoLead>(initial);
  const [country, setCountry] = useState<Country>(defaultCountry);
  const [sent, setSent] = useState(false);

  const phoneDigits = data.phone.replace(/\D/g, '');
  const expectedPhoneLen = maskLength(country.mask);

  const update = <K extends keyof DemoLead>(key: K, v: DemoLead[K]) =>
    setData((d) => ({ ...d, [key]: v }));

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
    // TODO: send lead to backend
    setSent(true);
  };

  return (
    <section className="demo-cta" id="demo-cta">
      <div className="demo-cta__inner">
        <div className="demo-cta__head">
          <h2 className="demo-cta__title">
            Посмотрите, как это работает на вашей команде
          </h2>
          <p className="demo-cta__subtitle">30 минут, ваш кейс, без обязательств.</p>
        </div>

        {sent ? (
          <div className="demo-cta__thanks">
            Спасибо! Мы свяжемся с вами в ближайшее время.
          </div>
        ) : (
          <form className="demo-form" onSubmit={handleSubmit} noValidate>
            <div className="demo-form__row">
              <div className="modal-field">
                <label className="modal-field__label">Как вас зовут*</label>
                <div className="modal-field__input">
                  <input
                    type="text"
                    value={data.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Ваше имя"
                    autoComplete="name"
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
                        e.target.value
                          .replace(/\D/g, '')
                          .slice(0, expectedPhoneLen),
                      )
                    }
                    aria-label="Телефон"
                  />
                </div>
              </div>
            </div>

            <div className="demo-form__consents">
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

            <div className="demo-form__footer">
              <button
                type="submit"
                className="demo-form__submit"
                disabled={!isValid}
              >
                Отправить
              </button>
              <p className="demo-form__disclaimer">
                Заполняя форму, вы соглашаетесь на обработку{' '}
                <a href="#">персональных данных</a> и получение информационных
                сообщений от группы компаний Иннотех
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
