import React from 'react';

class ContactBanner extends React.Component {
  
  render(){
    return (
      <section id="banner" className="banner banner--contact">
        <div className="banner__container">
          <div className="banner__content">
            <div className="banner__content-container">
              <div className="banner__divider">
                <img src="/assets/images/wave-divider.svg" alt=""/>
              </div>
              <h1 className="banner__title">Get In Touch</h1>
              <div className="banner__subtitle">
                Located at the Arsenal in Watertown MA, just outside of Boston.  I’m always looking for new projects, so feel free to reach out.
              </div>
              <div className="banner__form-wrapper">
                <contact-form site="mikalmorello.com" form-id="mvkrylrq"></contact-form>
              </div>
            </div>
          </div>
          <div className="banner__media">
            <img src="/assets/images/watertown-arsenal.jpg" alt="Watertown Arsenal" />
          </div>
        </div>
      </section>
    )
  }
  
}

export default ContactBanner;