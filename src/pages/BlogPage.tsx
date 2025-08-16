import React from 'react';
import Preloader from './Preloader';
import Overlay from './Overlay';
import SidebarOverlay from './SidebarOverlay';
import ScrollToTop from './ScrollToTop';
import MobileMenu from './MobileMenu';
import Header from './Header';
import BreadcrumbTwo from './BreadcrumbTwo';
import BlogSection from './BlogSection';
import BrandSection from './BrandSection';
import Footer from './Footer';
import BottomFooter from './BottomFooter';

const BlogPage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <SidebarOverlay />
      <ScrollToTop />
      <MobileMenu />
      <Header />
      <BreadcrumbTwo />
      <BlogSection />
      <BrandSection />
      <Footer />
      <BottomFooter />
    </>
  );
};

export default BlogPage;