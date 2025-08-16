import React from 'react';
import GlobalUI from './components/GlobalUI';
import MobileMenu from './components/MobileMenu';
import SaleOffer from './components/SaleOffer';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PopularCategories from './components/PopularCategories';
import NewArrivalProducts from './components/NewArrivalProducts';
import FeaturedProducts from './components/FeaturedProducts';
import BestSellingProducts from './components/BestSellingProducts';
import TopFeaturedAuthor from './components/TopFeaturedAuthor';
import TopPerformance from './components/TopPerformance';
import BlogSection from './components/BlogSection';
import BecomeSellerSection from './components/BecomeSellerSection';
import BrandSection from './components/BrandSection';
import Footer from './components/Footer';
import BottomFooter from './components/BottomFooter';

const HomePage: React.FC = () => {
  return (
    <>
      <GlobalUI />
      <MobileMenu />

      <main className="change-gradient">
        <SaleOffer />
        <Header />
        <HeroSection />
        <PopularCategories />
        <NewArrivalProducts />
        <FeaturedProducts />
        <BestSellingProducts />
        <TopFeaturedAuthor />
        <TopPerformance />
        <BlogSection />
        <BecomeSellerSection />
        <BrandSection />
        <Footer />
        <BottomFooter />
      </main>
    </>
  );
};

export default HomePage;