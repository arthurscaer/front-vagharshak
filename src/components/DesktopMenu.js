import { IconChevron, IconChevronLeft } from '../icons/Icons';

function DesktopMenu({ items, isSubmenu = false, onItemClick }) {
  return (
    <ul className={isSubmenu ? 'desktop-nav__submenu' : 'desktop-nav__list'}>
      {items.map((item) => {
        const hasChildren = Array.isArray(item.children) && item.children.length > 0;

        return (
          <li key={`${item.label}-${item.href}`} className="desktop-nav__item">
            <a className="desktop-nav__link" href={item.href} onClick={(event) => onItemClick(event, item.href)}>
              <span>{item.label}</span>
              {hasChildren ? (
                isSubmenu ? <IconChevronLeft className="desktop-nav__submenu-arrow" /> : <IconChevron className="desktop-nav__chevron" />
              ) : null}
            </a>
            {hasChildren ? <DesktopMenu items={item.children} isSubmenu onItemClick={onItemClick} /> : null}
          </li>
        );
      })}
    </ul>
  );
}

export default DesktopMenu;
