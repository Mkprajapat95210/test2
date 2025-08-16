import React from 'react';
import Preloader from './components/Preloader';
import Overlay from './components/Overlay';
import ScrollToTop from './components/ScrollToTop';
import MobileMenu from './components/MobileMenu';
import Header from './components/Header';
import BlogDetailsSection from './components/BlogDetailsSection';
import ArticleSection from './components/ArticleSection';
import BrandSection from './components/BrandSection';
import Footer from './components/Footer';
import BottomFooter from './components/BottomFooter';

const BlogDetailsPage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <MobileMenu />
      <ScrollToTop />
      <Header />
      <BlogDetailsSection />
      <ArticleSection />
      <BrandSection />
      <Footer />
      <BottomFooter />
    </>
  );
};

export default BlogDetailsPage;