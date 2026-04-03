import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero container">
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="line-1">
            The thinkers and 
            <svg className="underline-svg" viewBox="0 0 200 10" preserveAspectRatio="none">
              <path d="M0,5 Q100,0 200,5" stroke="var(--color-purple)" strokeWidth="3" fill="none" />
              <path d="M0,8 Q100,3 200,8" stroke="var(--color-orange)" strokeWidth="3" fill="none" />
            </svg>
          </span>
          <br />
          <span className="line-2">
            doers were <span className="highlight-pink">changing</span>
          </span>
          <br />
          <span className="line-3">
            the <span className="highlight-mint">status</span> Quo with
          </span>
        </h1>
        
        <p className="hero-subtitle">
          We are a team of strategists, designers communicators, researchers. Together,<br/>
          we believe that progress only happens when you refuse to play things safe.
        </p>

        <div className="hero-decorations">
           <div className="shape half-circle"></div>
           <svg className="shape scribble" viewBox="0 0 50 100">
              <path d="M10,10 Q40,30 20,50 T30,90" stroke="var(--color-coral)" strokeWidth="2" fill="none" />
              <path d="M20,10 Q50,30 30,50 T40,90" stroke="var(--color-text)" strokeWidth="2" fill="none" />
           </svg>
        </div>

        <div className="avatar-grid">
           {/* These will be repositioned via css to float around */}
           <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Team member" className="avatar av-1" />
           <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Team member" className="avatar av-2" />
           <img src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Team member" className="avatar av-3" />
           <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Team member" className="avatar av-4" />
           <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Team member" className="avatar av-5" />
           <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Team member" className="avatar av-6" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
