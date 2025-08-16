import React from 'react';
import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import Header from '../components/Header';
import BreadcrumbOne from '../components/BreadcrumbOne';
import FilterTab from '../components/FilterTab';
import FilterForm from '../components/FilterForm';
import FilterSidebar from '../components/FilterSidebar';
import ProductItem from '../components/ProductItem';
import Pagination from '../components/Pagination';
import ResourceSection from '../components/ResourceSection';
import BrandSection from '../components/BrandSection';
import Footer from '../components/Footer';

const AllProductPage: React.FC = () => {
  // Dummy product data for the main content area (All Item tab)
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
      price: "$129",
      prevPrice: "$236",
      sales: "100",
      rating: 5,
      reviewCount: 16
    },
    {
      imageSrc: "/assets/images/thumbs/product-img3.png",
      title: "SaaS dashboard digital products Title here",
      author: "themepix",
      price: "$79",
      prevPrice: "$99",
      sales: "900",
      rating: 5,
      reviewCount: 16
    },
    {
      imageSrc: "/assets/images/thumbs/product-img4.png",
      title: "SaaS dashboard digital products Title here",
      author: "themepix",
      price: "$59",
      prevPrice: "$129",
      sales: "1225",
      rating: 5,
      reviewCount: 16
    },
    {
      imageSrc: "/assets/images/thumbs/product-img5.png",
      title: "SaaS dashboard digital products Title here",
      author: "themepix",
      price: "$99",
      prevPrice: "$129",
      sales: "1300",
      rating: 5,
      reviewCount: 16
    },
    {
      imageSrc: "/assets/images/thumbs/product-img6.png",
      title: "SaaS dashboard digital products Title here",
      author: "themepix",
      price: "$129",
      prevPrice: "$256",
      sales: "200",
      rating: 5,
      reviewCount: 16
    },
    {
      imageSrc: "/assets/images/thumbs/product-img7.png",
      title: "SaaS dashboard digital products Title here",
      author: "themepix",
      price: "$129",
      prevPrice: "$259",
      sales: "500",
      rating: 5,
      reviewCount: 16
    },
    {
      imageSrc: "/assets/images/thumbs/product-img8.png",
      title: "SaaS dashboard digital products Title here",
      author: "themepix",
      price: "$79",
      prevPrice: "$99",
      sales: "2100",
      rating: 5,
      reviewCount: 16
    },
    {
      imageSrc: "/assets/images/thumbs/product-img9.png",
      title: "SaaS dashboard digital products Title here",
      author: "themepix",
      price: "$79",
      prevPrice: "$99",
      sales: "2100",
      rating: 5,
      reviewCount: 16
    },
    {
      imageSrc: "/assets/images/thumbs/product-img10.png",
      title: "SaaS dashboard digital products Title here",
      author: "themepix",
      price: "$79",
      prevPrice: "$99",
      sales: "2100",
      rating: 5,
      reviewCount: 16
    },
    {
      imageSrc: "/assets/images/thumbs/product-img11.png",
      title: "SaaS dashboard digital products Title here",
      author: "themepix",
      price: "$79",
      prevPrice: "$99",
      sales: "2100",
      rating: 5,
      reviewCount: 16
    },
    {
      imageSrc: "/assets/images/thumbs/product-img12.png",
      title: "SaaS dashboard digital products Title here",
      author: "themepix",
      price: "$79",
      prevPrice: "$99",
      sales: "2100",
      rating: 5,
      reviewCount: 16
    }
  ];

  return (
    <>
      <Preloader />
      <Overlay />
      <ScrollToTop />
      <MobileMenu />
      <Header />
      <BreadcrumbOne />

      <section className="all-product padding-y-120">
        <div className="container container-two">
          <div className="row">
            <div className="col-lg-12">
              <FilterTab />
              <FilterForm />
            </div>
            <div className="col-xl-3 col-lg-4">
              <FilterSidebar />
            </div>
            <div className="col-xl-9 col-lg-8">
              <div className="tab-content" id="pills-tabContent">
                <div className="tab-pane fade show active" id="pills-product" role="tabpanel" aria-labelledby="pills-product-tab" tabIndex={0}>
                  <div className="row gy-4 list-grid-wrapper">
                    {products.map((product, index) => (
                      <div className="col-xl-4 col-sm-6" key={index}>
                        <ProductItem {...product} />
                      </div>
                    ))}
                  </div>
                  <Pagination />
                </div>
                <div className="tab-pane fade" id="pills-bestMatch" role="tabpanel" aria-labelledby="pills-bestMatch-tab" tabIndex={0}>
                  <div className="row gy-4 list-grid-wrapper">
                    {products.map((product, index) => (
                      <div className="col-xl-4 col-sm-6" key={index}>
                        <ProductItem {...product} />
                      </div>
                    ))}
                  </div>
                  <Pagination />
                </div>
                <div className="tab-pane fade" id="pills-bestRating" role="tabpanel" aria-labelledby="pills-bestRating-tab" tabIndex={0}>
                  <div className="row gy-4 list-grid-wrapper">
                    {products.map((product, index) => (
                      <div className="col-xl-4 col-sm-6" key={index}>
                        <ProductItem {...product} />
                      </div>
                    ))}
                  </div>
                  <Pagination />
                </div>
                <div className="tab-pane fade" id="pills-trending" role="tabpanel" aria-labelledby="pills-trending-tab" tabIndex={0}>
                  <div className="row gy-4 list-grid-wrapper">
                    {products.map((product, index) => (
                      <div className="col-xl-4 col-sm-6" key={index}>
                        <ProductItem {...product} />
                      </div>
                    ))}
                  </div>
                  <Pagination />
                </div>
                <div className="tab-pane fade" id="pills-bestOffers" role="tabpanel" aria-labelledby="pills-bestOffers-tab" tabIndex={0}>
                  <div className="row gy-4 list-grid-wrapper">
                    {products.map((product, index) => (
                      <div className="col-xl-4 col-sm-6" key={index}>
                        <ProductItem {...product} />
                      </div>
                    ))}
                  </div>
                  <Pagination />
                </div>
                <div className="tab-pane fade" id="pills-bestSelling" role="tabpanel" aria-labelledby="pills-bestSelling-tab" tabIndex={0}>
                  <div className="row gy-4 list-grid-wrapper">
                    {products.map((product, index) => (
                      <div className="col-xl-4 col-sm-6" key={index}>
                        <ProductItem {...product} />
                      </div>
                    ))}
                  </div>
                  <Pagination />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ResourceSection />
      <BrandSection />
      <Footer />
    </>
  );
};

export default AllProductPage;