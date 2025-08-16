import React from 'react';
import { Link } from 'react-router-dom';

interface FooterLink {
  text: string;
  to: string;
}

interface FooterNavListProps {
  title: string;
  links: FooterLink[];
}

const FooterNavList: React.FC<FooterNavListProps> = ({ title, links }) => {
  return (
    <div className="footer-widget">
      <h5 className="footer-widget__title text-white">{title}</h5>
      <ul className="footer-lists">
        {links.map((link, index) => (
          <li key={index} className="footer-lists__item">
            <Link to={link.to} className="footer-lists__link">{link.text}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterNavList;