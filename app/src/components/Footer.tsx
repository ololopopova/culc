const sections = [
  { label: 'Преимущества', href: '#' },
  { label: 'Продукты', href: '#' },
  { label: 'Новое в DION', href: '#' },
  { label: 'FAQ', href: '#' },
  { label: 'Тарифы', href: '#' },
];

const legal = [
  { label: 'Политика конфиденциальности', href: '#' },
  { label: 'Пользовательское соглашение', href: '#' },
  { label: 'Соглашение на обработку персональных данных', href: '#' },
];

const socials = [
  { label: 'VK', icon: 'assets/vk.svg', href: 'https://vk.com/' },
  { label: 'Telegram', icon: 'assets/telegram.svg', href: 'https://t.me/' },
  { label: 'Дзен', icon: 'assets/zen.svg', href: 'https://dzen.ru/' },
  { label: 'vc.ru', icon: 'assets/vcru.svg', href: 'https://vc.ru/' },
  { label: 'TenChat', icon: 'assets/tenchat.svg', href: 'https://tenchat.ru/' },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <a href="/" className="site-footer__logo" aria-label="DION">
            <img src="assets/logo-footer.svg" alt="DION" width={79} height={19} />
          </a>
          <nav className="site-footer__nav" aria-label="Разделы">
            {sections.map((s) => (
              <a key={s.label} href={s.href}>
                {s.label}
              </a>
            ))}
          </nav>
          <a className="site-footer__support" href="mailto:support@dion.vc">
            Поддержка
          </a>
        </div>

        <div className="site-footer__divider" />

        <div className="site-footer__middle">
          <div className="site-footer__socials">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                className="site-footer__social"
                aria-label={s.label}
              >
                <img src={s.icon} alt="" />
              </a>
            ))}
          </div>

          <div className="site-footer__apps">
            <div className="site-footer__app app-mobile">
              <div className="app-title">Мобильное приложение</div>
              <div className="app-mobile__row">
                <div className="app-qr">
                  <img src="assets/qr.png" alt="QR code" />
                </div>
                <div className="app-mobile__right">
                  <div className="app-caption">
                    Наведите камерой, чтобы перейти в магазин приложений
                  </div>
                  <div className="app-stores">
                    <a
                      href="https://apps.apple.com/"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="app-store"
                    >
                      <img src="assets/appstore.png" alt="App Store" />
                    </a>
                    <a
                      href="https://play.google.com/"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="app-store"
                    >
                      <img src="assets/googleplay.png" alt="Google Play" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="site-footer__app">
              <div className="app-title">Веб-приложение</div>
              <div className="app-caption">
                Поддерживаем браузеры
                <br />
                Chrome и Yandex
              </div>
              <a
                className="app-link"
                href="https://dion.vc"
                target="_blank"
                rel="noreferrer noopener"
              >
                <span>dion.vc</span>
                <span className="app-link__arrow">
                  <img src="assets/arrow.svg" alt="" />
                </span>
              </a>
            </div>

            <div className="site-footer__app">
              <div className="app-title">Десктоп приложение</div>
              <div className="app-caption">
                Удобный
                <br />
                десктоп клиент
              </div>
              <a
                className="app-download"
                href="https://dion.vc/download"
                target="_blank"
                rel="noreferrer noopener"
              >
                Скачать
              </a>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <div className="site-footer__made">
            <img src="assets/ru.svg" alt="" width={18} height={28} />
            <span>Сделано в России</span>
          </div>
          <div className="site-footer__divider site-footer__divider--bottom" />
          <nav className="site-footer__legal" aria-label="Правовая информация">
            {legal.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
