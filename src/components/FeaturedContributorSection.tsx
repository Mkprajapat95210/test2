import React from 'react';
import { Link } from 'react-router-dom';

interface ContributorItemProps {
  imgSrc: string;
  name: string;
  soldItems: string;
  thumbImg: string;
}

const ContributorItem: React.FC<ContributorItemProps> = ({ imgSrc, name, soldItems, thumbImg }) => {
  return (
    <div className="col-sm-6 col-xs-6">
      <div className="contributor-item">
        <img src="/assets/images/icons/madel-badge.png" alt="" className="contributor-item__badge" />
        <div className="contributor-item__content">
          <div className="contributor-info flx-align gap-2">
            <div className="contributor-info__thumb">
              <img src={imgSrc} alt="" />
            </div>
            <div className="contributor-info__content">
              <h6 className="contributor-info__name mb-1 text-white">{name}</h6>
              <span className="contributor-info__text text-white font-14">{soldItems} Sold Items</span>
            </div>
          </div>
          <div className="contributor-item__thumb">
            <img src={thumbImg} alt="" className="cover-img" />
            <a href="#" className="contributor-item__link">
              <img src="/assets/images/icons/link-white.svg" alt="" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const FeaturedContributorSection: React.FC = () => {
  const contributors = [
    { imgSrc: "/assets/images/thumbs/contributor-img1.png", name: "Amplify", soldItems: "12558", thumbImg: "/assets/images/thumbs/contributor1.png" },
    { imgSrc: "/assets/images/thumbs/contributor-img2.png", name: "Radiuspoint", soldItems: "35462", thumbImg: "/assets/images/thumbs/contributor2.png" },
    { imgSrc: "/assets/images/thumbs/contributor-img3.png", name: "Ovious", soldItems: "2542", thumbImg: "/assets/images/thumbs/contributor3.png" },
    { imgSrc: "/assets/images/thumbs/contributor-img1.png", name: "Themex", soldItems: "6854", thumbImg: "/assets/images/thumbs/contributor1.png" },
  ];

  return (
    <section className="featured-contributor padding-y-120 position-relative z-index-1 overflow-hidden">
      <img src="/assets/images/shapes/pattern-curve-3.png" alt="" className="position-absolute start-0 top-0 z-index--1" />
      <img src="/assets/images/shapes/element-moon1.png" alt="" className="element two" />
      <img src="/assets/images/shapes/element1.png" alt="" className="element one" />
      <div className="container container-two">
        <div className="row gy-4 align-items-center">
          <div className="col-xl-4 col-lg-5">
            <div className="section-content">
              <div className="section-heading style-left">
                <h3 className="section-heading__title">Featured Contributors</h3>
                <p className="section-heading__desc font-18 w-sm">Who creates useful, qualitful, customer centric digital products</p>
              </div>
              <Link to="/profile" className="btn btn-main btn-lg pill fw-300"> All Contributors </Link>
            </div>
          </div>
          <div className="col-xl-2 d-xl-block d-none"></div>
          <div className="col-xl-6 col-lg-7">
            <div className="row gy-4">
              {contributors.map((contributor, index) => (
                <ContributorItem key={index} {...contributor} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedContributorSection;
