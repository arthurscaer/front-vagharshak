import DesktopMenu from './DesktopMenu';
import MobileMenu from './MobileMenu';
import menuItems from '../data/menuItems';
import { IconBurger, IconClose, IconSearch } from '../icons/Icons';

function Header({
  expandedItems,
  headerRef,
  menuHidden,
  mobileMenuOpen,
  onCloseMobileMenu,
  onMenuItemClick,
  onOpenMobileMenu,
  onSearchChange,
  onSearchClose,
  onSearchOpen,
  onToggleMobileItem,
  query,
  searchBoxRef,
  searchInputRef,
  searchOpen,
}) {
  return (
    <header ref={headerRef} className={`site-header ${menuHidden ? 'is-hidden' : ''}`}>
      <div className="header-top">
        <div className="header-top__inner page-width">
          <div className="header-top__start">
            <button type="button" className="header-icon-button header-icon-button--mobile" onClick={onOpenMobileMenu} aria-label="Open menu">
              <IconBurger />
            </button>
          </div>

          <a className="site-logo" href="#top" aria-label="Logotype home">
            <img src="/Logotype.png" alt="Logotype" width="181" height="27" />
          </a>

          <div ref={searchBoxRef} className={`search-box ${searchOpen ? 'is-open' : ''}`}>
            <button
              type="button"
              className="header-icon-button"
              onClick={onSearchOpen}
              aria-label="Open search"
            >
              <IconSearch />
            </button>

            <form className="search-panel" role="search" onSubmit={(event) => event.preventDefault()}>
              <label className="visually-hidden" htmlFor="post-search">
                Search posts
              </label>
              <input
                ref={searchInputRef}
                id="post-search"
                type="search"
                className="search-panel__input"
                value={query}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search posts"
              />
              <button type="button" className="search-panel__close" onClick={onSearchClose} aria-label="Close search">
                <IconClose />
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="desktop-menu-shell">
        <div className="desktop-menu page-width">
          <nav className="desktop-nav" aria-label="Primary navigation">
            <DesktopMenu items={menuItems} onItemClick={onMenuItemClick} />
          </nav>
        </div>
      </div>

      <MobileMenu
        expandedItems={expandedItems}
        isOpen={mobileMenuOpen}
        onClose={onCloseMobileMenu}
        onItemClick={onMenuItemClick}
        onToggleItem={onToggleMobileItem}
      />
    </header>
  );
}

export default Header;
