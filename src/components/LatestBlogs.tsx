import React from 'react';
import { Link } from 'react-router-dom';

interface BlogPostCardProps {
  imageSrc: string;
  tag: string;
  title: string;
}

const BlogPostCard: React.FC<BlogPostCardProps> = ({ imageSrc, tag, title }) => {
  return (
    <div className="col-lg-4 col-sm-6">
      <div className="post-item">
        <div className="post-item__thumb">
          <Link to="/blog-details" className="link">
            <img src={imageSrc} className="cover-img" alt=""/>
          </Link>
        </div>
        <div className="post-item__content">
          <div className="post-item__top flx-align">
            <Link to="/blog" className="post-item__tag pill font-14 text-heading fw-500 hover-text-main">{tag}</Link>
            <div className="post-item__date font-14 flx-align gap-2 font-14 text-heading fw-500">
              <span className="icon">
                <img src="/assets/images/icons/calendar.svg" alt="" className="white-version"/>
                <img src="/assets/images/icons/calendar-white.svg" alt="" className="dark-version"/>
              </span>
              <span className="text">Jan 17, 2024</span>
            </div>
          </div>
          <h5 className="post-item__title">
            <Link to="/blog-details" className="link">{title}</Link>
          </h5>
          <Link to="/blog-details" className="btn btn-outline-light pill fw-600">Read More </Link>
        </div>
      </div>
    </div>
  );
};

const LatestBlogs: React.FC = () => {
  return (
    <section className="blog padding-y-120 section-bg position-relative z-index-1 overflow-hidden">
      <img src="/assets/images/shapes/pattern-five.png" className="position-absolute end-0 top-0 z-index--1" alt=""/>
      <div className="container container-two">
        <div className="section-heading style-left style-flex flx-between align-items-end gap-3">
          <div className="section-heading__inner">
            <h3 className="section-heading__title">Browse all latest blogs and articles</h3>
          </div>
          <Link to="/blog" className="btn btn-main btn-lg pill">Browse All Articles </Link>
        </div>
        <div className="row gy-4">
          <BlogPostCard
            imageSrc="/assets/images/thumbs/blog1.png"
            tag="Hiring"
            title="How to hire a right business executive for your company"
          />
          <BlogPostCard
            imageSrc="/assets/images/thumbs/blog2.png"
            tag="Workshop"
            title="The Gig Economy: Adapting to a Flexible Workforce"
          />
          <BlogPostCard
            imageSrc="/assets/images/thumbs/blog3.png"
            tag="Project Management"
            title="The Future of Remote Work: Strategies for Success"
          />
        </div>
      </div>
    </section>
  );
};

export default LatestBlogs;