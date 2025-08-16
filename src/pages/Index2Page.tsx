import React from 'react';
import MobileMenu from '../components/MobileMenu';
import SaleOffer from '../components/SaleOffer';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import PopularCategories from '../components/PopularCategories';
import NewArrivalProducts from '../components/NewArrivalProducts';
import FeaturedProducts from '../components/FeaturedProducts';
import SellingProducts from '../components/SellingProducts';
import TopFeaturedAuthor from '../components/TopFeaturedAuthor';
import TopPerformance from '../components/TopPerformance';
import LatestBlogs from '../components/LatestBlogs';
import BecomeSellerSection from '../components/BecomeSellerSection';
import BrandSlider from '../components/BrandSlider';
import Footer from '../components/Footer';
import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import ScrollToTop from '../components/ScrollToTop';

const HomePage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <ScrollToTop />
      <MobileMenu />
      <main className="change-gradient">
        <SaleOffer />
        <Header />
        <HeroSection />
        <PopularCategories />
        <NewArrivalProducts />
        <FeaturedProducts />
        <SellingProducts />
        <TopFeaturedAuthor />
        <TopPerformance />
        <LatestBlogs />
        <BecomeSellerSection />
        <BrandSlider />
        <Footer />
      </main>
    </>
  );
};

export default HomePage;