import React from 'react';

const SocialIconList: React.FC = () => {
  return (
    <ul className="social-icon-list">
      <li className="social-icon-list__item">
        <a href="https://www.facebook.com/" className="social-icon-list__link flx-center"><i className="fab fa-facebook-f" /></a>
      </li>
      <li className="social-icon-list__item">
        <a href="https://www.twitter.com/" className="social-icon-list__link flx-center"> <i className="fab fa-twitter" /></a>
      </li>
      <li className="social-icon-list__item">
        <a href="https://www.linkedin.com/" className="social-icon-list__link flx-center"> <i className="fab fa-linkedin-in" /></a>
      </li>
      <li className="social-icon-list__item">
        <a href="https://www.pinterest.com/" className="social-icon-list__link flx-center"> <i className="fab fa-pinterest-p" /></a>
      </li>
      <li className="social-icon-list__item">
        <a href="https://www.pinterest.com/" className="social-icon-list__link flx-center"> <i className="fab fa-youtube" /></a>
      </li>
    </ul>
  );
};

export default SocialIconList;