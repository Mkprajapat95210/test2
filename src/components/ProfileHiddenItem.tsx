import React from 'react';
import ProfileSidebar from './ProfileSidebar';
import ResponseListItem from './ResponseListItem';

const ProfileHiddenItem: React.FC = () => {
  return (
    <div className="row justify-content-center">
      <div className="col-xxl-8 col-xl-10">
        <div className="product-reject__wrapper">
          <div className="card common-card border border-gray-five overflow-hidden">
            <div className="card-body">
              <div className="product-reject__content d-flex flex-sm-row flex-column align-items-start gap-md-5 gap-4">
                <div className="product-reviewer flx-align flex-nowrap gap-3 flex-shrink-0">
                  <div className="product-reviewer__thumb flex-shrink-0">
                    <img src="/assets/images/thumbs/client3.png" alt="" />
                  </div>
                  <div className="product-reviewer__content">
                    <h6 className="product-reviewer__name mb-0">John Doe</h6>
                    <span className="product-reviewer__designation font-14">Reviewer</span>
                  </div>
                </div>
                <div className="product-reject__item flex-grow-1">
                  <div className="product-reject-info flx-align flex-nowrap gap-3">
                    <div className="product-reject-info__thumb flex-shrink-0">
                      <img src="/assets/images/thumbs/rejected1.png" alt="" />
                    </div>
                    <div className="product-reject-info__content">
                      <h6 className="product-reject-info__name mb-0">Soft - reject CityScape HTML Template</h6>
                      <span className="product-reject-info__date font-14">12 March 2024 at 09:21am</span>
                    </div>
                  </div>
                  <ul className="response-list">
                    <ResponseListItem
                      title="01.Responsive Issues: "
                      description="Your files either inaccurately represented as responsive or have responsive layout iusser issues.please take a moment to make sure that your design layout looks correct at different breakpoints and that all text is scaled appropriately for smaller decices."
                    />
                    <ResponseListItem
                      title="02.Typograpgy Hierarchy: "
                      description="As my understanding, there are two parts of hierarchy — Visual and Logic. For visual hierarchy, I usually use font matching, shapes or color to enhance it. And for logic hierarchy, I often start from the spacing control, especially poetic space art. Simply, we need to enhance the important content and tell the visitors which you should focus on"
                    />
                    <ResponseListItem
                      title="03. Placeholder Imagtes: "
                      description="Please delete the images form the main and replace them with placeholders. so that so that client can just placeholder files."
                    />
                    <ResponseListItem
                      title="04.Loding Time: "
                      description="Reduce web loading time, some times take more time for loading for open your URL. so fixed loading time."
                    />
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="card common-card border border-gray-five overflow-hidden">
            <div className="card-body">
              <div className="product-reject__content d-flex flex-sm-row flex-column align-items-start gap-md-5 gap-4">
                <div className="product-reviewer flx-align flex-nowrap gap-3 flex-shrink-0">
                  <div className="product-reviewer__thumb flex-shrink-0">
                    <img src="/assets/images/thumbs/client3.png" alt="" />
                  </div>
                  <div className="product-reviewer__content">
                    <h6 className="product-reviewer__name mb-0">John William</h6>
                    <span className="product-reviewer__designation font-14">Reviewer</span>
                  </div>
                </div>
                <div className="product-reject__item flex-grow-1">
                  <div className="product-reject-info flx-align flex-nowrap gap-3">
                    <div className="product-reject-info__thumb flex-shrink-0">
                      <img src="/assets/images/thumbs/rejected1.png" alt="" />
                    </div>
                    <div className="product-reject-info__content">
                      <h6 className="product-reject-info__name mb-0">Soft - reject FixTurbo HTML Template</h6>
                      <span className="product-reject-info__date font-14">10 March 2024 at 10:35am</span>
                    </div>
                  </div>
                  <ul className="response-list">
                    <ResponseListItem
                      title="01.Responsive Issues: "
                      description="Your files either inaccurately represented as responsive or have responsive layout iusser issues.please take a moment to make sure that your design layout looks correct at different breakpoints and that all text is scaled appropriately for smaller decices."
                    />
                    <ResponseListItem
                      title="02.Typograpgy Hierarchy: "
                      description="As my understanding, there are two parts of hierarchy — Visual and Logic. For visual hierarchy, I usually use font matching, shapes or color to enhance it. And for logic hierarchy, I often start from the spacing control, especially poetic space art. Simply, we need to enhance the important content and tell the visitors which you should focus on"
                    />
                    <ResponseListItem
                      title="03. Placeholder Imagtes: "
                      description="Please delete the images form the main and replace them with placeholders. so that so that client can just placeholder files."
                    />
                    <ResponseListItem
                      title="04.Loding Time: "
                      description="Reduce web loading time, some times take more time for loading for open your URL. so fixed loading time."
                    />
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHiddenItem;