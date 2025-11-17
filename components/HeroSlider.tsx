

import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_SLIDE_IMAGES } from '../constants';
import { useTranslation } from '../useTranslation'; // Import useTranslation

interface HeroSliderProps {
  id: string;
}

const HeroSlider: React.FC<HeroSliderProps> = ({ id }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slideElementMapRef = useRef<Map<number, HTMLDivElement>>(new Map());
  const intervalRef = useRef<number | null>(null);
  const parallaxTriggersRef = useRef<ScrollTrigger[]>([]); // New ref for parallax triggers
  const { t } = useTranslation(); // Use the translation hook

  const setSlideRef = useCallback((index: number) => (node: HTMLDivElement | null) => {
    if (node) {
      slideElementMapRef.current.set(index, node);
    } else {
      // On unmount, remove the element from the map
      slideElementMapRef.current.delete(index);
    }
  }, []); // Empty dependency array means this function is stable across renders

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? HERO_SLIDE_IMAGES.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === HERO_SLIDE_IMAGES.length - 1 ? 0 : prevIndex + 1
    );
  };

  // Effect for initial setup, auto-advance, and parallax setup
  useEffect(() => {
    // Setup parallax for each slide's background image
    // Ensure existing parallax triggers are killed before creating new ones on re-mount (e.g., in StrictMode)
    parallaxTriggersRef.current.forEach(trigger => trigger.kill());
    parallaxTriggersRef.current = [];

    HERO_SLIDE_IMAGES.forEach((_, index) => {
      const slide = slideElementMapRef.current.get(index);
      if (slide) {
        const parallaxTween = gsap.fromTo(slide,
          { backgroundPositionY: '0%' }, // Start background at the top of the element
          {
            backgroundPositionY: '100%', // Animate background to the bottom of the element (moves 'up' relative to scroll)
            ease: 'none',
          }
        );

        const trigger = ScrollTrigger.create({
          trigger: slide,
          start: 'top bottom', // When the top of the slide enters the viewport from the bottom
          end: 'bottom top',   // When the bottom of the slide exits the viewport to the top
          scrub: true,         // Smoothly link animation to scroll position
          animation: parallaxTween,
        });
        parallaxTriggersRef.current.push(trigger);
      }
    });

    return () => {
      // Clean up all references from the map when component unmounts
      slideElementMapRef.current.clear();
      // Kill all parallax ScrollTriggers created by this component
      parallaxTriggersRef.current.forEach(trigger => trigger.kill());
      parallaxTriggersRef.current = []; // Clear the array
    };
  }, []); // Run only once on mount for initial setup and parallax

  // Effect for slide transitions and auto-advance when currentIndex changes
  useEffect(() => {
    // Clear the existing interval whenever currentIndex changes to reset the timer
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    // GSAP animation for slide transitions
    HERO_SLIDE_IMAGES.forEach((_, index) => {
      const slide = slideElementMapRef.current.get(index);
      if (slide) {
        if (index === currentIndex) {
          gsap.fromTo(
            slide,
            { opacity: 0, scale: 0.98 },
            { opacity: 1, scale: 1, duration: 1, ease: 'power2.out' }
          );
        } else {
          gsap.to(slide, { opacity: 0, scale: 0.98, duration: 0.5, ease: 'power2.in' });
        }
      }
    });

    // Restart the interval after a slide change
    intervalRef.current = window.setInterval(() => {
      nextSlide();
    }, 7000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [currentIndex, nextSlide]); // Re-run effect when currentIndex or nextSlide changes

  return (
    <section id={id} className="relative w-full h-screen overflow-hidden flex items-center justify-center pt-16 md:pt-0 bg-neutral-900">
      {HERO_SLIDE_IMAGES.map((slide, index) => (
        <div
          key={index}
          ref={setSlideRef(index)} // Use the useCallback ref for each slide
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url(${slide.src})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center p-8">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
              {t(slide.titleKey)}
            </h1>
            <p className="text-lg md:text-2xl text-neutral-200 max-w-3xl drop-shadow-md">
              {t(slide.descriptionKey)}
            </p>
            <a
              href="#menu"
              className="mt-8 px-8 py-4 bg-emerald-600 text-white text-xl font-semibold rounded-full shadow-lg hover:bg-emerald-700 transition-all duration-300 transform hover:scale-105"
            >
              {t('hero.viewMenuButton')}
            </a>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 bg-white bg-opacity-30 p-3 rounded-full text-white hover:bg-opacity-50 transition-colors duration-300 z-10 focus:outline-none focus:ring-2 focus:ring-white"
        aria-label={t('hero.prevSlide')}
      >
        <svg
          className="w-6 h-6 md:w-8 md:h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15 19l-7-7 7-7"
          ></path>
        </svg>
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-white bg-opacity-30 p-3 rounded-full text-white hover:bg-opacity-50 transition-colors duration-300 z-10 focus:outline-none focus:ring-2 focus:ring-white"
        aria-label={t('hero.nextSlide')}
      >
        <svg
          className="w-6 h-6 md:w-8 md:h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 5l7 7-7 7"
          ></path>
        </svg>
      </button>

      {/* Dots for navigation */}
      <div className="absolute bottom-8 flex space-x-3 z-10">
        {HERO_SLIDE_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full bg-white transition-all duration-300 ${
              index === currentIndex ? 'bg-opacity-100 scale-125' : 'bg-opacity-50 hover:bg-opacity-75'
            }`}
            aria-label={t('hero.goToSlide', { slideNumber: index + 1 })}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
