import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  return (
    <section className="testimonials container">
      <h2 className="testimonials-title">
        <span className="highlight-mint">What</span> our customer<br/>
        says <span className="line-1">
          About Us
          <svg className="underline-svg" viewBox="0 0 200 10" preserveAspectRatio="none">
             <path d="M0,8 Q100,0 200,8" stroke="var(--color-orange)" strokeWidth="3" fill="none" />
          </svg>
        </span>
      </h2>

      <div className="testimonials-content">
        <div className="scattered-avatars">
           <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Customer" className="t-av av-1" />
           <img src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Customer" className="t-av av-2" />
           <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Customer" className="t-av av-3" />
           <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Customer" className="t-av av-4" />
           <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Customer" className="t-av av-5" />
           <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Customer" className="t-av av-6" />
        </div>

        <div className="quote-box">
          <p>
            Elementum delivered the site with native timeline
            as they requested. In the end, the client found a 50%
            increase in traffic within days since its launch. They
            also had an impressive ability to use technologies that
            the company hasn't used, which have also proved to
            be easy to use and reliable.
          </p>
        </div>

        <div className="speaker-image">
           <div className="speaker-border"></div>
           <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Quoted Customer" />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
