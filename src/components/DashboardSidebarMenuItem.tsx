import React from 'react';
import { Link } from 'react-router-dom';

interface DashboardSidebarMenuItemProps {
  label: string;
  to: string;
  iconSrc: string;
  activeIconSrc: string;
}

const DashboardSidebarMenuItem: React.FC<DashboardSidebarMenuItemProps> = ({ label, to, iconSrc, activeIconSrc }) => {
  return (
    <li className="sidebar-list__item">
      <Link to={to} className="sidebar-list__link">
        <span className="sidebar-list__icon">
          <img src={iconSrc} alt="" className="icon" />
          <img src={activeIconSrc} alt="" className="icon icon-active" />
        </span>
        <span className="text">{label}</span>
      </Link>
    </li>
  );
};

export default DashboardSidebarMenuItem;