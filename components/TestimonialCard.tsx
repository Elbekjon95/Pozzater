

import React, { useRef, useEffect } from 'react';
import { Testimonial } from '../types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from '../useTranslation'; // Import useTranslation

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  const stars = [];
  for (let i = 0; i < 5; i++) {
    if (i < rating) {
      stars.push(
        <svg
          key={i}
          className="w-5 h-5 text-yellow-400 fill-current"
          viewBox="0 0 24 24"
        >
          <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279L12 18.896l-7.416 3.917 1.48-8.279L.0 9.306l8.332-1.151L12 .587z" />
        </svg>
      );
    } else {
      stars.push(
        <svg
          key={i}
          className="w-5 h-5 text-neutral-400 fill-current" // Adjusted to neutral-400 for better visibility
          viewBox="0 0 24 24"
        >
          <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279L12 18.896l-7.416 3.917 1.48-8.279L.0 9.306l8.332-1.151L12 .587z" />
        </svg>
      );
    }
  }
  return <div className="flex justify-center mb-3">{stars}</div>;
};

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null); // Ref to store ScrollTrigger instance
  const { t } = useTranslation(); // Use the translation hook

  useEffect(() => {
    const card = cardRef.current;
    if (card) {
      gsap.set(card, { opacity: 0, y: 50 }); // Initial state for scroll animation

      // FIX: Assign the ScrollTrigger instance, not the Tween, to scrollTriggerRef.current.
      const animationTween = gsap.to(card, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
      scrollTriggerRef.current = animationTween.scrollTrigger || null; // Access the ScrollTrigger instance from the Tween
    }

    return () => {
      scrollTriggerRef.current?.kill(); // Kill the specific ScrollTrigger instance on unmount
    };
  }, []);

  return (
    <div ref={cardRef} className="bg-white p-8 rounded-xl shadow-lg text-center transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
      <img
        src={testimonial.avatarUrl}
        alt={t(testimonial.nameKey)}
        className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-4 border-emerald-200 shadow-md"
      />
      <StarRating rating={testimonial.rating} />
      <p className="text-neutral-700 text-lg italic mb-4">"{t(testimonial.reviewKey)}"</p>
      <h4 className="font-semibold text-emerald-600 text-xl">- {t(testimonial.nameKey)}</h4>
    </div>
  );
};

export default TestimonialCard;