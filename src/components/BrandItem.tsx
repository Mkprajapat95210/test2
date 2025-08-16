import React from 'react';

const BrandItem: React.FC<{ whiteImgSrc: string; darkImgSrc: string }> = ({ whiteImgSrc, darkImgSrc }) => {
  return (
    <div className="brand-item d-flex align-items-center justify-content-center">
      <img src={whiteImgSrc} alt="" className="white-version" />
      <img src={darkImgSrc} alt="" className="dark-version" />
    </div>
  );
};

export default BrandItem;
