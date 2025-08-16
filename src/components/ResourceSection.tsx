import React from 'react';
import ProductItem from './ProductItem'; 
import { Link } from 'react-router-dom';

const ResourceSection: React.FC = () => {
  const products = [
    {
      imageSrc: "/assets/images/thumbs/product-img1.png",
      title: "SaaS dashboard digital products Title here",
      author: "themepix",
      price: "$120",
      prevPrice: "$259",
      sales: "1200",
      rating: 5,
      reviewCount: 16
    },
    {
      imageSrc: "/assets/images/thumbs/product-img2.png",
      title: "SaaS dashboard digital products Title here",
      author: "themepix",
      price: "$100",
      prevPrice: "$130",
      sales: "952",
      rating: 5,
      reviewCount: 16
    },
    {
      imageSrc: "/assets/images/thumbs/product-img3.png",
      title: "SaaS dashboard digital products Title here",
      author: "themepix",
      price: "$160",
      prevPrice: "$000",
      sales: "1000",
      rating: 5,
      reviewCount: 16
    },
    {
      imageSrc: "/assets/images/thumbs/product-img4.png",
      title: "SaaS dashboard digital products Title here",
      author: "themepix",
      price: "$250",
      prevPrice: "$300",
      sales: "320",
      rating: 5,
      reviewCount: 16
    },
    {
      imageSrc: "/assets/images/thumbs/product-img5.png",
      title: "SaaS dashboard digital products Title here",
      author: "themepix",
      price: "$65",
      prevPrice: "$85",
      sales: "1001",
      rating: 5,
      reviewCount: 16
    }
  ];

  return (
    <section className="resource style-two padding-y-120 section-bg position-relative z-index-1 overflow-hidden">

      <img src="/assets/images/shapes/element-moon1.png" alt="" className="element one" />
      <img src="/assets/images/shapes/curve-pattern3.png" alt="" className="d-none position-absolute end-0 top-0 z-index--1" />
      
      <div className="container container-two">
        <div className="section-heading style-left style-flex flx-between align-items-end gap-3">
            <div className="section-heading__inner w-lg">
                <h3 className="section-heading__title">Free Resources</h3>
                <p className="section-heading__desc">Every month we pick some best products for you. This month's best web themes &amp; templates have arrived, chosen by our content specialists.</p>
            </div>
            <Link to="#" className="btn btn-main btn-lg pill">View All Items</Link>
        </div>
        <div className="resource-slider gy-4">
            {products.map((product, index) => (
              <ProductItem key={index} {...product} />
            ))}
        </div>
    </div>
    </section>
  );
};

export default ResourceSection;