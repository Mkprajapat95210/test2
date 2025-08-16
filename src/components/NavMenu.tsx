import React from 'react';
import { Link } from 'react-router-dom';

interface NavLinkItem {
  text: string;
  to?: string;
  href?: string;
  submenu?: NavLinkItem[];
}

const navLinks: NavLinkItem[] = [
  {
    text: 'Home',
    to: 'javascript:void(0)',
    submenu: [
      { text: 'Home One', to: '/' },
      { text: 'Home Two', to: '/home-two' },
      { text: 'Home Three', to: '/home-three' }
    ]
  },
  {
    text: 'Products',
    to: 'javascript:void(0)',
    submenu: [
      { text: 'All Products', to: '/all-product' },
      { text: 'Product Details', to: '/product-details' }
    ]
  },
  {
    text: 'Pages',
    to: 'javascript:void(0)',
    submenu: [
      { text: 'Profile', to: '/profile' },
      { text: 'Shopping Cart', to: '/cart' },
      { text: 'Mailing Address', to: '/cart-personal' },
      { text: 'Payment Method', to: '/cart-payment' },
      { text: 'Preview Order', to: '/cart-thank-you' },
      { text: 'Dashboard', to: '/dashboard' }
    ]
  },
  {
    text: 'Blog',
    to: 'javascript:void(0)',
    submenu: [
      { text: 'Blog', to: '/blog' },
      { text: 'Blog Details', to: '/blog-details' },
      { text: 'Blog Details Sidebar', to: '/blog-details-sidebar' }
    ]
  },
  {
    text: 'Contact',
    to: '/contact'
  }
];

interface NavMenuProps {
  isMobile?: boolean;
}

const NavMenu: React.FC<NavMenuProps> = ({ isMobile = false }) => {
  const renderNavLink = (item: NavLinkItem, index: number) => {
    const isInternalLink = item.to && !item.to.startsWith('http') && item.to !== 'javascript:void(0)';
    const Tag = isInternalLink ? Link : 'a';
    const linkProps = isInternalLink ? { to: item.to } : { href: item.href || (item.to === 'javascript:void(0)' ? '#' : undefined) };

    return (
      <li key={index} className={`nav-menu__item ${item.submenu ? 'has-submenu' : ''}`}>
        <Tag {...linkProps} className="nav-menu__link">
          {item.text}
        </Tag>
        {item.submenu && (
          <ul className="nav-submenu">
            {item.submenu.map((subItem, subIndex) => (
              <li key={subIndex} className="nav-submenu__item">
                {subItem.to && !subItem.to.startsWith('http') ? (
                  <Link to={subItem.to} className="nav-submenu__link">
                    {subItem.text}
                  </Link>
                ) : (
                  <a href={subItem.href} className="nav-submenu__link">
                    {subItem.text}
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <ul className={`nav-menu flx-align ${isMobile ? 'nav-menu--mobile' : ''}`}>
      {navLinks.map(renderNavLink)}
    </ul>
  );
};

export default NavMenu;