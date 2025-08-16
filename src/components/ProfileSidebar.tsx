import React from 'react';
import { Link } from 'react-router-dom';
import BadgeList from './BadgeList';
import StarRating from './StarRating';
import FeaturedItem from './FeaturedItem';
import SocialIconList from './SocialIconList';

const ProfileSidebar: React.FC = () => {
  return (
    <div className="profile-sidebar">
      <div className="profile-sidebar__item">
        <h5 className="mb-4">Featured Items</h5>
        <FeaturedItem
          imgSrc="/assets/images/thumbs/featured-item-img.png"
          title="Personal portfolio one page template"
          purchases="250 Purchases"
          rating="5.0"
          ratingsCount="116"
          detailsLink="/products/details"
        />

        <div className="profile-sidebar__author">
          <div className="author-details p-0 border-0 mt-0">
            <div className="d-flex align-items-center gap-2">
              <div className="author-details__thumb flex-shrink-0">
                <img src="/assets/images/thumbs/author-details-img.png" alt="" />
              </div>
              <div className="author-details__content">
                <h6 className="author-details__name font-18 mb-2">Oviousdev</h6>
                <span className="d-flex align-items-center gap-1">
                  <StarRating count={5} size="font-11" />
                  <span className="star-rating__text text-body"> 5.0</span>
                </span>
              </div>
            </div>
            <BadgeList classNames="flx-align gap-2 mt-3" />
            <Link to="/profile" className="btn btn-outline-light w-100 pill mt-32 fw-600">Total 89 Items</Link>
          </div>
        </div>
      </div>
      <div className="profile-sidebar__item">
        <h5 className="profile-sidebar__title">Email to Support</h5>
        <form action="#">
          <div className="row gy-4">
            <div className="col-12">
              <label htmlFor="emailsId" className="form-label mb-2 font-18 fw-500">Email</label>
              <input type="email" className="common-input radius-8 common-input--md" id="emailsId" placeholder="dpmarket@gmail.com" />
            </div>
            <div className="col-12">
              <label htmlFor="messagesId" className="form-label mb-2 font-18 fw-500">Message</label>
              <textarea className="common-input radius-8" id="messagesId" placeholder="Write Message" />
            </div>
            <div className="col-12">
              <button type="submit" className="btn btn-main btn-md w-100">Send</button>
            </div>
          </div>
        </form>
      </div>
      <div className="profile-sidebar__item">
        <h5 className="profile-sidebar__title">Social Profile</h5>
        <SocialIconList />
      </div>
    </div>
  );
};

export default ProfileSidebar;