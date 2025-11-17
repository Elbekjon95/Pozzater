

import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import SectionHeader from './components/SectionHeader';
import PizzaCard from './components/PizzaCard';
import TestimonialCard from './components/TestimonialCard';
import CanvasEffect from './components/CanvasEffect';
import Footer from './components/Footer';
import CartModal from './components/CartModal'; // Import CartModal
import ToastContainer from './components/ToastContainer'; // Import ToastContainer
import { PIZZAS, SPECIAL_PIZZAS, TESTIMONIALS, FRESH_INGREDIENTS, LOCATIONS } from './constants';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from './useTranslation';

// Add custom CSS for bounce animation
const customCss = `
  @keyframes bounce-custom {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-5px);
    }
  }
  .animate-bounce-custom {
    animation: bounce-custom 1s infinite;
  }
`;

const App: React.FC = () => {
  const { t } = useTranslation();

  useEffect(() => {
    // Inject custom CSS for animation
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = customCss;
    document.head.appendChild(styleSheet);

    const elements = Array.from(document.querySelectorAll<HTMLDivElement>('.gsap-scroll-element'));

    elements.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 70 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    return () => {
      // Cleanup GSAP ScrollTriggers when component unmounts
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      document.head.removeChild(styleSheet); // Clean up injected style
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <CartModal /> {/* Render the CartModal */}
      <ToastContainer /> {/* Render the ToastContainer */}

      <main className="flex-grow">
        {/* Section 1: Hero Slider */}
        <HeroSlider id="home" />

        {/* Section 2: Main Pizza Menu */}
        <section id="menu" className="py-20 md:py-24 bg-gradient-to-br from-emerald-50 to-emerald-100 relative overflow-hidden">
          <CanvasEffect className="opacity-30 z-0" />
          <div className="container mx-auto px-6 relative z-10">
            <div className="gsap-scroll-element">
              <SectionHeader
                titleKey="menu.title"
                subtitleKey="menu.subtitle"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12">
              {PIZZAS.map((pizza) => (
                <PizzaCard key={pizza.id} pizza={pizza} />
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Special Offers / Seasonal Pizzas */}
        <section id="specials" className="py-20 md:py-24 bg-emerald-50 relative overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="gsap-scroll-element">
              <SectionHeader
                titleKey="specials.title"
                subtitleKey="specials.subtitle"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12">
              {SPECIAL_PIZZAS.map((pizza) => (
                <PizzaCard key={pizza.id} pizza={pizza} />
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Our Story / About Us */}
        <section id="about" className="py-20 md:py-24 bg-neutral-900 text-white relative">
          <img
            src="https://images.unsplash.com/photo-1582234372078-438ac85ae144?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt={t('about.imageAlt')}
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
            <div className="gsap-scroll-element">
              <h2 className="text-4xl md:text-5xl font-extrabold text-emerald-400 mb-6 leading-tight">
                {t('about.title')}
              </h2>
              <p className="text-lg md:text-xl text-neutral-200 mb-8 leading-relaxed">
                {t('about.paragraph1')}
              </p>
              <p className="text-lg md:text-xl text-neutral-200 mb-10 leading-relaxed">
                {t('about.paragraph2')}
              </p>
              <button className="px-8 py-4 bg-emerald-600 text-white text-xl font-semibold rounded-full shadow-lg hover:bg-emerald-700 transition-all duration-300 transform hover:scale-105">
                {t('about.learnMoreButton')}
              </button>
            </div>
          </div>
        </section>

        {/* Section 5: Fresh Ingredients Showcase */}
        <section className="py-20 md:py-24 bg-gradient-to-br from-emerald-50 to-emerald-100">
          <div className="container mx-auto px-6">
            <div className="gsap-scroll-element">
              <SectionHeader
                titleKey="ingredients.title"
                subtitleKey="ingredients.subtitle"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {FRESH_INGREDIENTS.map((ingredient, index) => (
                <div key={index} className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
                  <img
                    src={ingredient.imageUrl}
                    alt={t(ingredient.nameKey)}
                    className="w-32 h-32 object-cover rounded-full mb-4 border-4 border-emerald-100 transform hover:scale-110 transition-transform duration-300"
                  />
                  <h3 className="text-xl font-bold text-neutral-800 mb-2">{t(ingredient.nameKey)}</h3>
                  <p className="text-neutral-600 text-sm">{t(ingredient.descriptionKey)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* Section 6: Customer Reviews */}
        <section id="reviews" className="py-20 md:py-24 bg-emerald-50 relative overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="gsap-scroll-element">
              <SectionHeader
                titleKey="reviews.title"
                subtitleKey="reviews.subtitle"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {TESTIMONIALS.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </section>

        {/* Section 7: Locations & Contact Form */}
        <section id="locations-contact" className="py-20 md:py-24 bg-gradient-to-br from-emerald-50 to-emerald-100 relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <div className="gsap-scroll-element">
              <SectionHeader
                titleKey="locationsContact.title"
                subtitleKey="locationsContact.subtitle"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
              {/* Left Column: Locations */}
              <div id="locations" className="gsap-scroll-element p-8 md:p-10 bg-white rounded-xl shadow-lg flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-bold text-emerald-600 mb-6 border-b-2 border-emerald-200 pb-3">{t('locationsContact.locationsHeader')}</h3>
                  <div className="space-y-8">
                    {LOCATIONS.map((location, index) => (
                      <div key={index} className="flex items-start space-x-4">
                        <svg className="w-8 h-8 text-emerald-500 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path></svg>
                        <div>
                          <h4 className="text-xl font-semibold text-neutral-800">{t(location.nameKey)}</h4>
                          <p className="text-neutral-700">{t(location.addressKey)}</p>
                          <p className="text-neutral-600 italic">{location.phone}</p>
                          <a
                            href={location.mapLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-emerald-500 hover:text-emerald-700 font-medium text-sm mt-1 transition-colors duration-300"
                          >
                            {t('locationsContact.getDirections')}
                            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Feedback Form */}
              <div id="contact" className="gsap-scroll-element p-8 md:p-10 bg-white rounded-xl shadow-lg">
                <h3 className="text-3xl font-bold text-emerald-600 mb-6 border-b-2 border-emerald-200 pb-3">{t('locationsContact.contactHeader')}</h3>
                <form className="space-y-6">
                  <div>
                    <label htmlFor="contact-name" className="block text-neutral-700 text-sm font-bold mb-2">{t('contactForm.nameLabel')}</label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      className="shadow-sm appearance-none border border-neutral-300 rounded-lg w-full py-3 px-4 text-neutral-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-200"
                      placeholder={t('contactForm.namePlaceholder')}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-neutral-700 text-sm font-bold mb-2">{t('contactForm.emailLabel')}</label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      className="shadow-sm appearance-none border border-neutral-300 rounded-lg w-full py-3 px-4 text-neutral-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-200"
                      placeholder={t('contactForm.emailPlaceholder')}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="block text-neutral-700 text-sm font-bold mb-2">{t('contactForm.subjectLabel')}</label>
                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      className="shadow-sm appearance-none border border-neutral-300 rounded-lg w-full py-3 px-4 text-neutral-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-200"
                      placeholder={t('contactForm.subjectPlaceholder')}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-neutral-700 text-sm font-bold mb-2">{t('contactForm.messageLabel')}</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      className="shadow-sm appearance-none border border-neutral-300 rounded-lg w-full py-3 px-4 text-neutral-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-200 resize-y"
                      placeholder={t('contactForm.messagePlaceholder')}
                    ></textarea>
                  </div>
                  <div className="flex justify-center">
                    <button
                      type="submit"
                      className="px-8 py-3 bg-emerald-600 text-white font-semibold rounded-full shadow-md hover:bg-emerald-700 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                    >
                      {t('contactForm.sendButton')}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;