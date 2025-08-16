import React from 'react';
import LatestBlogItem from './LatestBlogItem';
import CategoryList from './CategoryList';
import TagList from './TagList';

const BlogDetailsSidebar: React.FC = () => {
  return (
    <div className="common-sidebar-wrapper">
      <div className="common-sidebar p-0">
        <form action="#" autoComplete="off">
          <div className="search-box w-100">
            <input type="text" className="common-input border-0" placeholder="Type here..." />
            <button type="submit" className="icon line-height-1 rounded-icon white-version">
              <img src="/assets/images/icons/search-dark.svg" alt="" />
            </button>
            <button type="submit" className="icon line-height-1 rounded-icon dark-version">
              <img src="/assets/images/icons/search-dark-white.svg" alt="" />
            </button>
          </div>
        </form>
      </div>

      <div className="common-sidebar">
        <h6 className="common-sidebar__title">Recent News</h6>
        <LatestBlogItem
          imgSrc="/assets/images/thumbs/latest-blog1.png"
          date="January 15, 2024"
          title="There are many variations of business consulting."
          link="/blog-details"
        />
        <LatestBlogItem
          imgSrc="/assets/images/thumbs/latest-blog2.png"
          date="January 15, 2024"
          title="Maecenas malesuada mauris libero, ultricies vehicula."
          link="/blog-details"
        />
        <LatestBlogItem
          imgSrc="/assets/images/thumbs/latest-blog3.png"
          date="January 15, 2024"
          title="Phasellus sollicitudin massa aliquet ultricies condimentum."
          link="/blog-details"
        />
      </div>

      <div className="common-sidebar">
        <h6 className="common-sidebar__title"> Categories </h6>
        <CategoryList />
      </div>

      <div className="common-sidebar">
        <h6 className="common-sidebar__title"> Popular Tags </h6>
        <TagList />
      </div>
    </div>
  );
};

export default BlogDetailsSidebar;
