import React from 'react';
import { Link } from 'react-router-dom';

const TagList: React.FC = () => {
  return (
    <ul className="tag-list flx-align gap-2">
      <li className="tag-list__item">
        <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Digital</Link>
      </li>
      <li className="tag-list__item">
        <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Template</Link>
      </li>
      <li className="tag-list__item">
        <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Web Design</Link>
      </li>
      <li className="tag-list__item">
        <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">SaaS</Link>
      </li>
      <li className="tag-list__item">
        <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Products</Link>
      </li>
      <li className="tag-list__item">
        <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">App</Link>
      </li>
      <li className="tag-list__item">
        <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Development</Link>
      </li>
      <li className="tag-list__item">
        <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">UI/UX</Link>
      </li>
      <li className="tag-list__item">
        <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Marketing</Link>
      </li>
      <li className="tag-list__item">
        <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">HTML</Link>
      </li>
      <li className="tag-list__item">
        <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Web App</Link>
      </li>
      <li className="tag-list__item">
        <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Design</Link>
      </li>
    </ul>
  );
};

export default TagList;
