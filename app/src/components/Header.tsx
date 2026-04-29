export function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="/" className="site-header__logo" aria-label="DION — главная">
          <img src="assets/logo-menu.svg" alt="DION" width={83} height={20} />
        </a>
        <a href="#calc" className="site-header__cta">
          Попробовать бесплатно
        </a>
      </div>
    </header>
  );
}
