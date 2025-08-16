import React from 'react';
import { Link } from 'react-router-dom';

interface MobileMenuItemProps {
  label: string;
  to?: string;
  hasSubmenu?: boolean;
  children?: React.ReactNode;
}

const MobileMenuItem: React.FC<MobileMenuItemProps> = ({ label, to, hasSubmenu, children }) => {
  const linkContent = to ? (
    <Link to={to} className="nav-menu__link">{label}</Link>
  ) : (
    <a href="javascript:void(0)" className="nav-menu__link">{label}</a>
  );

  return (
    <li className={`nav-menu__item ${hasSubmenu ? 'has-submenu' : ''}`}>
      {linkContent}
      {hasSubmenu && children && (
        <ul className="nav-submenu">
          {children}
        </ul>
      )}
    </li>
  );
};

export default MobileMenuItem;