

import React, { useRef, useEffect } from 'react';
import { Pizza } from '../types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from '../useTranslation';
import { useCart } from '../useCart'; // Import useCart
import { useToast } from '../useToast'; // Import useToast

interface PizzaCardProps {
  pizza: Pizza;
}

const PizzaCard: React.FC<PizzaCardProps> = ({ pizza }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const { t } = useTranslation();
  const { addToCart } = useCart(); // Get addToCart from context
  const { showToast } = useToast(); // Get showToast from context

  useEffect(() => {
    const card = cardRef.current;
    if (card) {
      gsap.set(card, { opacity: 0, y: 50, scale: 0.95 });

      const animationTween = gsap.to(card, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
      scrollTriggerRef.current = animationTween.scrollTrigger || null;

      const handleMouseEnter = () => {
        gsap.to(card, { scale: 1.03, boxShadow: '0 10px 20px rgba(0,0,0,0.15)', duration: 0.3, ease: 'power2.out' });
      };

      const handleMouseLeave = () => {
        gsap.to(card, { scale: 1, boxShadow: '0 4px 6px rgba(0,0,0,0.1)', duration: 0.3, ease: 'power2.out' });
      };

      card.addEventListener('mouseenter', handleMouseEnter);
      card.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        card.removeEventListener('mouseenter', handleMouseEnter);
        card.removeEventListener('mouseleave', handleMouseLeave);
        scrollTriggerRef.current?.kill();
      };
    }
  }, []);

  const handleAddToCart = () => {
    addToCart(pizza);
  };

  return (
    <div
      ref={cardRef}
      className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 ease-in-out cursor-pointer hover:shadow-xl group"
    >
      <div className="relative h-60 overflow-hidden">
        <img
          src={pizza.imageUrl}
          alt={t(pizza.nameKey)}
          className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
        />
        {pizza.isSpecial && (
          <span className="absolute top-4 right-4 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
            {t('pizzaCard.specialTag')}
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-neutral-800 mb-2">{t(pizza.nameKey)}</h3>
        <p className="text-neutral-600 text-sm mb-4 line-clamp-2">{t(pizza.descriptionKey)}</p>
        <div className="flex justify-between items-center mt-auto">
          <span className="text-3xl font-extrabold text-emerald-600">
            ${pizza.price.toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            className="px-5 py-2 bg-emerald-500 text-white font-semibold rounded-full hover:bg-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-md"
          >
            {t('pizzaCard.addToCart')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PizzaCard;