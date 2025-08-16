import React from 'react';
import Header from './components/Header';
import MobileMenu from './components/MobileMenu';
import Preloader from './components/Preloader';
import Overlay from './components/Overlay';
import ScrollToTopButton from './components/ScrollToTopButton';
import BlogDetailsSection from './components/BlogDetailsSection';
import ArticleSection from './components/ArticleSection';
import BrandSection from './components/BrandSection';
import Footer from './components/Footer';
import BottomFooter from './components/BottomFooter';

const BlogDetailsSidebarPage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <ScrollToTopButton />
      <MobileMenu />
      <Header />

      <main>
        <BlogDetailsSection />
        <ArticleSection />
        <BrandSection />
      </main>

      <Footer />
      <BottomFooter />
    </>
  );
};

export default BlogDetailsSidebarPage;
