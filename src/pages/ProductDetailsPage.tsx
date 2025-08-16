import React from 'react';
import Preloader from './components/Preloader';
import Overlay from './components/Overlay';
import ScrollToTop from './components/ScrollToTop';
import MobileMenu from './components/MobileMenu';
import Header from './components/Header';
import BreadcrumbTwo from './components/BreadcrumbTwo';
import ProductDetailsContentTab from './components/ProductDetailsContentTab';
import ProductRatingTab from './components/ProductRatingTab';
import ProductCommentsTab from './components/ProductCommentsTab';
import ProductSidebar from './components/ProductSidebar';
import BrandSection from './components/BrandSection';
import Footer from './components/Footer';
import BottomFooter from './components/BottomFooter';

const ProductDetailsPage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <ScrollToTop />
      <MobileMenu />
      <Header />
      <BreadcrumbTwo />

      <div className="product-details mt-32 padding-b-120">
        <div className="container container-two">
          <div className="row gy-4">
            <div className="col-lg-8">
              <div className="tab-content" id="pills-tabContent">
                <div className="tab-pane fade show active" id="pills-product-details" role="tabpanel" aria-labelledby="pills-product-details-tab" tabIndex={0}>
                  <ProductDetailsContentTab />
                </div>
                <div className="tab-pane fade" id="pills-rating" role="tabpanel" aria-labelledby="pills-rating-tab" tabIndex={0}>
                  <ProductRatingTab />
                </div>
                <div className="tab-pane fade" id="pills-comments" role="tabpanel" aria-labelledby="pills-comments-tab" tabIndex={0}>
                  <ProductCommentsTab />
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <ProductSidebar />
            </div>
          </div>
        </div>
      </div>

      <BrandSection />
      <Footer />
      <BottomFooter />
    </>
  );
};

export default ProductDetailsPage;