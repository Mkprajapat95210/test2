import React from 'react';

interface StarRatingProps {
  count: number;
  size?: string;
}

const StarRating: React.FC<StarRatingProps> = ({ count, size = '' }) => {
  return (
    <ul className="star-rating">
      {Array.from({ length: count }).map((_, index) => (
        <li className={`star-rating__item ${size}`} key={index}><i className="fas fa-star" /></li>
      ))}
    </ul>
  );
};

export default StarRating;