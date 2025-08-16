import React from 'react';
import BlogDetailsTop from './BlogDetailsTop';
import BlogDetailsContent from './BlogDetailsContent';

const BlogDetailsSection: React.FC = () => {
  return (
    <section className="blog-details padding-y-120 position-relative overflow-hidden">
      <div className="container container-two">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <BlogDetailsTop />
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <BlogDetailsContent />
          </div>
        </div>
      </div>
    </section>
  );
};
export default BlogDetailsSection;