import React from 'react';
import NotFoundContent from './components/NotFoundContent';
import Footer from './components/Footer';

const NotFoundPage: React.FC = () => {
  return (
    <div style={{ height: "auto", minHeight: "100%" }}>
      <NotFoundContent />
      <Footer />
    </div>
  );
};

export default NotFoundPage;