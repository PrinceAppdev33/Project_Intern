import React from 'react';
import './FeatureSplit.css';

const FeatureSplit = () => {
  return (
    <div className="features-container">
      {/* Background curvy line across both features */}
      <svg className="bg-line" viewBox="0 0 1000 600" preserveAspectRatio="none">
         <path d="M-100,50 Q200,100 350,250 T650,250 T1100,200" stroke="var(--color-coral)" strokeWidth="2" fill="none" opacity="0.6"/>
         <path d="M-50,300 Q150,250 400,450 T800,250 T1100,400" stroke="var(--color-coral)" strokeWidth="2" fill="none" opacity="0.6"/>
      </svg>

      <section className="feature-row container">
        <div className="feature-content">
          <h2 className="feature-title">
            <span className="line-1">
              Tomorrow should<br/>
              <svg className="underline-svg" viewBox="0 0 200 10" preserveAspectRatio="none">
                <path d="M0,8 Q100,0 200,8" stroke="var(--color-orange)" strokeWidth="3" fill="none" />
              </svg>
            </span>
            be better than <span className="highlight-mint">today</span>
          </h2>
          <p className="feature-desc">
            We are a team of strategists, designers communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe.
          </p>
          <a href="#" className="read-more">Read more <span className="line"></span></a>
        </div>
        <div className="feature-image">
          <div className="image-mask-circle">
            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Team working" />
          </div>
          <div className="shape-square pink-square"></div>
        </div>
      </section>

      <section className="feature-row reverse container">
        <div className="feature-content">
          <h2 className="feature-title">
            <span className="highlight-mint">See</span> how we can<br/>
            <span className="line-1">
              help you progress
              <svg className="underline-svg" viewBox="0 0 200 10" preserveAspectRatio="none">
                <path d="M0,8 Q100,0 200,8" stroke="var(--color-orange)" strokeWidth="3" fill="none" />
              </svg>
            </span>
          </h2>
          <p className="feature-desc">
            We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design digital, comms and social research.
          </p>
          <a href="#" className="read-more">Read more <span className="line"></span></a>
        </div>
        <div className="feature-image">
          <div className="image-mask-triangle">
             <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Team meeting" />
          </div>
          <div className="shape-triangle pink-triangle"></div>
        </div>
      </section>
    </div>
  );
};

export default FeatureSplit;
