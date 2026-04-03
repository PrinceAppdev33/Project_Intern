import React from 'react';
import { ArrowRight } from 'lucide-react';
import './ServicesList.css';

const ServicesList = () => {
  const services = [
    {
      subtitle: "Office of multiple\ninterest content",
      title: "Colaborative & partnership"
    },
    {
      subtitle: "The hanger U.S Air force\ndigital expendiental",
      title: "We talk about our weight"
    },
    {
      subtitle: "Delta faucet content,\nsocial, digital",
      title: "Piloting digital confidence"
    }
  ];

  return (
    <section className="services-section container">
      <h2 className="services-title">
        What we <span className="highlight-mint">can</span><br/>
        <span className="line-1">
          offer
          <svg className="underline-svg offset" viewBox="0 0 200 10" preserveAspectRatio="none">
            <path d="M0,8 Q100,0 200,8" stroke="var(--color-orange)" strokeWidth="3" fill="none" />
          </svg>
        </span>
        {" "}you!
      </h2>

      <div className="services-list-container">
        {services.map((service, index) => (
          <div className="service-item" key={index}>
            <div className="service-subtitle">
              {service.subtitle.split('\n').map((line, i) => <React.Fragment key={i}>{line}<br/></React.Fragment>)}
            </div>
            <div className="service-title-container">
              <h3 className="service-title">{service.title}</h3>
              {index === 2 && (
                 <div className="service-sticker">
                    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Abstract sticker" />
                 </div>
              )}
            </div>
            <div className="service-arrow">
              <ArrowRight strokeWidth={1} size={28} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesList;
