import { IconChevron, IconClose } from '../icons/Icons';
import menuItems from '../data/menuItems';

function MobileMenuList({ items, expandedItems, onItemClick, onToggle, trail = 'root' }) {
  return (
    <ul className="mobile-menu__list">
      {items.map((item) => {
        const hasChildren = Array.isArray(item.children) && item.children.length > 0;
        const itemKey = `${trail}-${item.label}`;
        const isExpanded = Boolean(expandedItems[itemKey]);

        return (
          <li key={itemKey} className="mobile-menu__item">
            <div className="mobile-menu__row">
              <a className="mobile-menu__link" href={item.href} onClick={(event) => onItemClick(event, item.href)}>
                {item.label}
              </a>
              {hasChildren ? (
                <button
                  type="button"
                  className={`mobile-menu__toggle ${isExpanded ? 'is-expanded' : ''}`}
                  onClick={() => onToggle(itemKey)}
                  aria-label={isExpanded ? `Collapse ${item.label}` : `Expand ${item.label}`}
                  aria-expanded={isExpanded}
                >
                  <IconChevron />
                </button>
              ) : null}
            </div>
            {hasChildren && isExpanded ? (
              <MobileMenuList items={item.children} expandedItems={expandedItems} onItemClick={onItemClick} onToggle={onToggle} trail={itemKey} />
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

function MobileMenu({ expandedItems, isOpen, onClose, onItemClick, onToggleItem }) {
  return (
    <div className={`mobile-menu ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
      <button type="button" className="mobile-menu__backdrop" onClick={onClose} aria-label="Close mobile menu" />
      <aside className="mobile-menu__panel" aria-label="Mobile navigation">
        <div className="mobile-menu__header">
          <a className="site-logo site-logo--drawer" href="#top" aria-label="Logotype home">
            <img src="/Logotype.png" alt="Logotype" width="160" height="24" />
          </a>
          <button type="button" className="header-icon-button" onClick={onClose} aria-label="Close menu">
            <IconClose />
          </button>
        </div>

        <nav className="mobile-menu__nav" aria-label="Mobile primary navigation">
          <MobileMenuList items={menuItems} expandedItems={expandedItems} onItemClick={onItemClick} onToggle={onToggleItem} />
        </nav>
      </aside>
    </div>
  );
}

export default MobileMenu;
