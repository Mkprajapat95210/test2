import React from 'react';
import { Link } from 'react-router-dom';

interface ProductItemProps {
  imgSrc: string;
  title: string;
  author: string;
  price: string;
  prevPrice: string;
  sales: string;
  rating: number;
  reviews: number;
}

const ProductItem: React.FC<ProductItemProps> = ({ imgSrc, title, author, price, prevPrice, sales, rating, reviews }) => {
  return (
    <div className="product-item box-shadow">
      <div className="product-item__thumb d-flex">
        <Link to="/product-details" className="link w-100">
          <img src={imgSrc} alt="" className="cover-img" />
        </Link>
        <button type="button" className="product-item__wishlist"><i className="fas fa-heart"></i></button>
      </div>
      <div className="product-item__content">
        <h6 className="product-item__title">
          <Link to="/product-details" className="link">{title}</Link>
        </h6>
        <div className="product-item__info flx-between gap-2">
          <span className="product-item__author">
            by
            <Link to="/profile" className="link hover-text-decoration-underline"> {author}</Link>
          </span>
          <div className="flx-align gap-2">
            <h6 className="product-item__price mb-0">{price}</h6>
            <span className="product-item__prevPrice text-decoration-line-through">{prevPrice}</span>
          </div>
        </div>
        <div className="product-item__bottom flx-between gap-2">
          <div>
            <span className="product-item__sales font-14 mb-2">{sales} Sales</span>
            <div className="d-flex align-items-center gap-1">
              <ul className="star-rating">
                {Array.from({ length: 5 }).map((_, i) => (
                  <li key={i} className="star-rating__item font-11"><i className="fas fa-star"></i></li>
                ))}
              </ul>
              <span className="star-rating__text text-heading fw-500 font-14"> ({reviews})</span>
            </div>
          </div>
          <Link to="/product-details" className="btn btn-outline-light btn-sm pill">Live Demo</Link>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;