import React from 'react';
import { Link } from 'react-router-dom';
import StarRating from './StarRating';

interface FeaturedItemProps {
  imgSrc: string;
  title: string;
  purchases: string;
  rating: string;
  ratingsCount: string;
  detailsLink: string;
}

const FeaturedItem: React.FC<FeaturedItemProps> = ({ imgSrc, title, purchases, rating, ratingsCount, detailsLink }) => {
  return (
    <div className="featured-item d-flex align-items-center gap-4">
      <div className="featured-item__thumb">
        <Link to={detailsLink} className="link"><img src={imgSrc} alt="" /></Link>
      </div>
      <div className="featured-item__content">
        <h6 className="featured-item__title mb-2"><Link to={detailsLink} className="link">{title}</Link></h6>
        <span className="featured-item__text mb-2 text-heading fw-500">{purchases}</span>
        <div className="d-flex align-items-center gap-1">
          <StarRating count={5} size="font-11" />
          <span className="star-rating__text text-body font-14"> {rating} </span>
          <span className="star-rating__text text-body font-14"> ({ratingsCount})</span>
        </div>
      </div>
    </div>
  );
};

export default FeaturedItem;