import React from 'react';
import NotFoundContent from './NotFoundContent';
import NotFoundFooter from './NotFoundFooter';

const NotFoundPage: React.FC = () => {
  return (
    <div
      style={{
        color: '#444',
        margin: '0',
        font: 'normal 14px/20px Arial, Helvetica, sans-serif',
        height: '100%',
        backgroundColor: '#fff'
      }}
    >
      <NotFoundContent />
      <NotFoundFooter />
    </div>
  );
};

export default NotFoundPage;