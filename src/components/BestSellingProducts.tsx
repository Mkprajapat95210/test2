import React from 'react';
import { Link } from 'react-router-dom';

interface BestSellingProductCardProps {
  image: string;
  title: string;
  author: string;
  price: string;
  prevPrice: string;
  sales: string;
}

const BestSellingProductCard: React.FC<BestSellingProductCardProps> = ({ image, title, author, price, prevPrice, sales }) => {
  return (
    <div className="product-item shadow-sm overlay-none">
      <div className="product-item__thumb d-flex max-h-unset">
        <Link to="/product-details" className="link w-100">
          <img src={image} alt="" className="cover-img" />
        </Link>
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
            <span className="product-item__sales font-16 mb-2">{sales} Sales</span>
            <ul className="star-rating gap-2">
              <li className="star-rating__item font-16"><i className="fas fa-star" /></li>
              <li className="star-rating__item font-16"><i className="fas fa-star" /></li>
              <li className="star-rating__item font-16"><i className="fas fa-star" /></li>
              <li className="star-rating__item font-16"><i className="fas fa-star" /></li>
              <li className="star-rating__item font-16"><i className="fas fa-star" /></li>
            </ul>
          </div>
          <div className="flx-align gap-2">
            <Link to="/product-details" className="btn btn-outline-light download-icon btn-icon btn-icon--sm pill">
              <span className="icon">
                <img src="/assets/images/icons/download.svg" alt="" className="white-version" />
                <img src="/assets/images/icons/download-white.svg" alt="" className="dark-version" />
              </span>
            </Link>
            <Link to="/product-details" className="btn btn-outline-light pill">Live Demo</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const BestSellingProducts: React.FC = () => {
  const products = [
    {
      image: '/assets/images/thumbs/product-img12.png',
      title: 'Title here digital products new marketplace theme',
      author: 'themepix',
      price: '$56',
      prevPrice: '$65',
      sales: '1230',
    },
    {
      image: '/assets/images/thumbs/product-img13.png',
      title: 'Title here digital products new marketplace theme',
      author: 'themepix',
      price: '$32',
      prevPrice: '$40',
      sales: '1230',
    },
    {
      image: '/assets/images/thumbs/product-img14.png',
      title: 'Title here digital products new marketplace theme',
      author: 'themepix',
      price: '$90',
      prevPrice: '$120',
      sales: '1230',
    },
    {
      image: '/assets/images/thumbs/product-img13.png',
      title: 'Title here digital products new marketplace theme',
      author: 'themepix',
      price: '$56',
      prevPrice: '$54',
      sales: '1230',
    },
  ];

  return (
    <section className="selling-product padding-y-120 position-relative z-index-1 overflow-hidden">
      <img src="/assets/images/gradients/selling-gradient.png" alt="" className="bg--gradient" />

      <img src="/assets/images/shapes/element2.png" alt="" className="element one" />
      <img src="/assets/images/shapes/element1.png" alt="" className="element two" />

      <img src="/assets/images/shapes/curve-pattern1.png" alt="" className="position-absolute start-0 top-0 z-index--1" />
      <img src="/assets/images/shapes/curve-pattern2.png" alt="" className="position-absolute end-0 top-0 z-index--1" />

      <div className="container container-two">
        <div className="section-heading style-left style-white flx-between max-w-unset gap-4">
          <div>
            <h3 className="section-heading__title">Weekly Best selling Products</h3>
            <p className="section-heading__desc font-18">Every month we pick some best products for you. This month&apos;s best web themes &amp; templates have arrived, chosen by our content specialists.</p>
          </div>
          <Link to="/all-product" className="btn btn-main btn-lg pill fw-300">
            View All Items
          </Link>
        </div>
        <div className="selling-product-slider">
          {products.map((product, index) => (
            <BestSellingProductCard key={index} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellingProducts;