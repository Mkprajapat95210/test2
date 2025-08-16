import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';

const SellingProducts: React.FC = () => {
  const productData = {
    title: "Title here digital products new marketplace theme",
    author: "themepix",
    sales: "1230",
    reviews: 5
  };

  const products = [
    { ...productData, imageSrc: "/assets/images/thumbs/product-img12.png", currentPrice: "$56", prevPrice: "$65" },
    { ...productData, imageSrc: "/assets/images/thumbs/product-img13.png", currentPrice: "$32", prevPrice: "$40" },
    { ...productData, imageSrc: "/assets/images/thumbs/product-img14.png", currentPrice: "$90", prevPrice: "$120" },
    { ...productData, imageSrc: "/assets/images/thumbs/product-img13.png", currentPrice: "$56", prevPrice: "$54" }
  ];

  return (
    <section className="selling-product padding-y-120 position-relative z-index-1 overflow-hidden">
      <img src="/assets/images/gradients/selling-gradient.png" alt="" className="bg--gradient"/>

      <img src="/assets/images/shapes/element2.png" alt="" className="element one"/>
      <img src="/assets/images/shapes/element1.png" alt="" className="element two"/>

      <img src="/assets/images/shapes/curve-pattern1.png" alt="" className="position-absolute start-0 top-0 z-index--1"/>
      <img src="/assets/images/shapes/curve-pattern2.png" alt="" className="position-absolute end-0 top-0 z-index--1"/>

      <div className="container container-two">
        <div className="section-heading style-left style-white flx-between max-w-unset gap-4">
          <div>
            <h3 className="section-heading__title">Weekly Best selling Products</h3>
            <p className="section-heading__desc font-18">Every month we pick some best products for you. This month's best web themes & templates have arrived, chosen by our content specialists.</p>
          </div>
          <Link to="/all-product" className="btn btn-main btn-lg pill fw-300">
            View All Items
          </Link>
        </div>
        <div className="selling-product-slider">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              imageSrc={product.imageSrc}
              title={product.title}
              author={product.author}
              currentPrice={product.currentPrice}
              prevPrice={product.prevPrice}
              sales={product.sales}
              reviews={product.reviews}
              boxShadow={true}
              overlayNone={true}
              maxHUnset={true}
              downloadBtn={true}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SellingProducts;