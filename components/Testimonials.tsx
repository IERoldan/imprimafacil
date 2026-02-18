
import React, { useState, useRef, useCallback } from 'react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Mauro Daniel",
    role: "Cliente",
    quote: "Atención rápida y confiable",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjUXmuKjpzfHjkorlYF0v56OZYcE1T9VdlCoZwAAO-imzbu9GlEJoA=w45-h45-p-rp-mo-br100",
    rating: 5
  },
  {
    id: 2,
    name: "Natalia Acevedo",
    role: "Cliente",
    quote: "Excelente servicio",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjVsJfNaPVTG0JtSQ77fk7CwJpKbCzDRJt4rxEgmG0XjghHx8zjiRQ=w45-h45-p-rp-mo-ba3-br100",
    rating: 5
  },
  {
    id: 3,
    name: "Baco",
    role: "Cliente",
    quote: "Dan un excelente servicio técnico, atención excelente y soluciones de inmediato. Muy recomendable 10/10",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjWOSFxl6Cb8UqaMcajV6uPqoG-EUZm7vonCtU5ltOyMFfrWh_up=w45-h45-p-rp-mo-br100",
    rating: 5
  },
  {
    id: 4,
    name: "Lucía Fernández",
    role: "Cliente",
    quote: "Resolvieron el problema de mi impresora en menos de una hora. Servicio impecable y muy profesional.",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjVsJfNaPVTG0JtSQ77fk7CwJpKbCzDRJt4rxEgmG0XjghHx8zjiRQ=w45-h45-p-rp-mo-ba3-br100",
    rating: 5
  },
  {
    id: 5,
    name: "Ramiro Sánchez",
    role: "Cliente",
    quote: "Los mejores precios en insumos y una atención al cliente de primera. Siempre vuelvo.",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjUXmuKjpzfHjkorlYF0v56OZYcE1T9VdlCoZwAAO-imzbu9GlEJoA=w45-h45-p-rp-mo-br100",
    rating: 5
  }
];

const StarIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#facc15" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" />
  </svg>
);

const TestimonialCard: React.FC<{ t: Testimonial }> = ({ t }) => (
  <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg text-left h-full flex flex-col">
    <div className="flex gap-0.5 mb-4">
      {[...Array(t.rating)].map((_, i) => (
        <StarIcon key={i} />
      ))}
    </div>
    <p className="text-brand-gray italic mb-6 flex-1 leading-relaxed">"{t.quote}"</p>
    <div className="flex items-center gap-3">
      <img className="w-12 h-12 rounded-full object-cover bg-gray-200 ring-2 ring-gray-100" alt={t.name} src={t.image} />
      <div>
        <p className="font-bold text-sm text-brand-dark">{t.name}</p>
        <p className="text-xs text-brand-gray">{t.role}</p>
      </div>
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);
  const total = testimonials.length;

  // Touch/swipe handling
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(() => {
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 50;
    if (diff > threshold) {
      // Swipe left → next
      setActive((a) => (a >= total - 1 ? 0 : a + 1));
    } else if (diff < -threshold) {
      // Swipe right → prev
      setActive((a) => (a <= 0 ? total - 1 : a - 1));
    }
  }, [total]);

  const prev = () => setActive((a) => (a <= 0 ? total - 1 : a - 1));
  const next = () => setActive((a) => (a >= total - 1 ? 0 : a + 1));

  // Position each card relative to the active index
  const getOffset = (index: number): number => {
    let diff = index - active;
    if (diff > Math.floor(total / 2)) diff -= total;
    if (diff < -Math.floor(total / 2)) diff += total;
    return diff;
  };

  const getCardStyle = (index: number): React.CSSProperties => {
    const offset = getOffset(index);
    const absOffset = Math.abs(offset);

    if (absOffset > 2) {
      return { opacity: 0, pointerEvents: 'none', transform: 'scale(0.7)', zIndex: 0, visibility: 'hidden' as const };
    }

    // Use percentage-based offsets to avoid overflow issues
    const configs: Record<number, { xPercent: number; scale: number; opacity: number; z: number }> = {
      0: { xPercent: 0, scale: 1, opacity: 1, z: 30 },
      1: { xPercent: 85, scale: 0.88, opacity: 0.5, z: 20 },
      2: { xPercent: 145, scale: 0.78, opacity: 0.2, z: 10 },
    };

    const cfg = configs[absOffset];
    const direction = offset < 0 ? -1 : 1;

    return {
      transform: `translateX(${direction * cfg.xPercent}%) scale(${cfg.scale})`,
      opacity: cfg.opacity,
      zIndex: cfg.z,
      pointerEvents: absOffset === 0 ? 'auto' : 'none',
    };
  };

  return (
    <section
      className="py-20 bg-bg-light border-t border-gray-200"
      style={{ overflowX: 'clip', overflowY: 'visible' }}
    >
      <div className="max-w-4xl mx-auto text-center px-6 mb-12">
        <h2 className="text-2xl font-bold text-brand-dark">Lo que dicen nuestros clientes</h2>
        <p className="text-brand-gray mt-2">Reseñas reales de Google Maps</p>
      </div>

      {/* Carousel with touch support */}
      <div
        className="relative"
        style={{ height: '320px', overflowX: 'clip', overflowY: 'visible' }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Cards stacked and positioned */}
        <div className="absolute inset-0 flex items-center justify-center">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className="absolute transition-all duration-500 ease-in-out cursor-pointer"
              style={{
                width: '400px',
                maxWidth: '85vw',
                ...getCardStyle(i),
              }}
              onClick={() => setActive(i)}
            >
              <TestimonialCard t={t} />
            </div>
          ))}
        </div>

        {/* Left arrow — desktop only */}
        <button
          onClick={prev}
          aria-label="Anterior"
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 hidden md:flex items-center justify-center rounded-full bg-white/90 backdrop-blur border border-gray-200 shadow-lg hover:shadow-xl hover:bg-white transition-all text-brand-dark"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* Right arrow — desktop only */}
        <button
          onClick={next}
          aria-label="Siguiente"
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 hidden md:flex items-center justify-center rounded-full bg-white/90 backdrop-blur border border-gray-200 shadow-lg hover:shadow-xl hover:bg-white transition-all text-brand-dark"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* Dots — fixed size, only color changes */}
      <div className="flex justify-center gap-2.5 mt-8">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`Ir a reseña ${i + 1}`}
            className={`w-3 h-3 rounded-full transition-colors duration-300 ${i === active
                ? 'bg-brand-blue'
                : 'bg-gray-300 hover:bg-gray-400'
              }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
