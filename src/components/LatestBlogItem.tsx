import React from 'react';
import { Link } from 'react-router-dom';

const LatestBlogItem: React.FC<{ imgSrc: string; date: string; title: string; link: string }> = ({ imgSrc, date, title, link }) => {
  return (
    <div className="latest-blog">
      <div className="latest-blog__thumb">
        <Link to={link}> <img src={imgSrc} className="cover-img" alt="" /></Link>
      </div>
      <div className="latest-blog__content">
        <span className="latest-blog__date font-14 mb-2">{date}</span>
        <h6 className="latest-blog__title fw-500 font-body font-16">
          <Link to={link}>{title}</Link>
        </h6>
      </div>
    </div>
  );
};

export default LatestBlogItem;
