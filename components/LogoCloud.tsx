import React from 'react';

const LogoCloud: React.FC = () => {
  const logos = [
    { src: "/logos/agroclasic.webp", alt: "Agroclasic" },
    { src: "/logos/altos_singul.webp", alt: "Altos de San Lorenzo" },
    { src: "/logos/bp.webp", alt: "BP" },
    { src: "/logos/capelli.webp", alt: "Capelli" },
    { src: "/logos/citrar.webp", alt: "Citrar" },
    { src: "/logos/comotti.webp", alt: "Comotti" },
    { src: "/logos/corralon_salta.webp", alt: "Corralón Salta" },
    { src: "/logos/correo.webp", alt: "Correo Argentino" },
    { src: "/logos/discar.webp", alt: "Discar" },
    { src: "/logos/facultad.webp", alt: "Facultad" },
    { src: "/logos/gemsa.webp", alt: "Gemsa" },
    { src: "/logos/geneva.webp", alt: "Geneva" },
    { src: "/logos/golosinas_noa.webp", alt: "Golosinas NOA" },
    { src: "/logos/ipr.webp", alt: "IPR" },
    { src: "/logos/ivess.webp", alt: "Ivess" },
    { src: "/logos/jake_mate.webp", alt: "Jake Mate" },
    { src: "/logos/jim.webp", alt: "JIM" },
    { src: "/logos/kia.webp", alt: "KIA" },
    { src: "/logos/leon.webp", alt: "León Alperovich" },
    { src: "/logos/mantenimiento.webp", alt: "Mantenimiento" },
    { src: "/logos/me_educas.webp", alt: "Me Educas" },
    { src: "/logos/mirador_tafi.webp", alt: "Mirador de Tafí" },
    { src: "/logos/parque_de_la_paz.webp", alt: "Parque de la Paz" },
    { src: "/logos/porter.webp", alt: "Porter" },
    { src: "/logos/ppl.webp", alt: "PPL" },
    { src: "/logos/ro_acevedo.webp", alt: "Roberto Acevedo" },
    { src: "/logos/roca.webp", alt: "Roca" },
    { src: "/logos/salas.webp", alt: "Salas" },
    { src: "/logos/schilman.webp", alt: "Schilman" },
    { src: "/logos/solmar.webp", alt: "Solmar" },
    { src: "/logos/tensac.webp", alt: "Tensac" },
    { src: "/logos/trevelin.webp", alt: "Trevelin" },
    { src: "/logos/unt.webp", alt: "UNT" },
    { src: "/logos/via.webp", alt: "Vía 24" },
    { src: "/logos/vidrial.webp", alt: "Vidrial" },
  ];

  return (
    <div className="border-y border-gray-100 bg-white py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
          Empresas que confían en nosotros
        </p>
      </div>

      <div className="relative">
        {/* Gradient masks for smooth fade effect at edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10"></div>

        <div className="flex overflow-hidden">
          {/* First set of logos */}
          <div className="flex animate-infinite-scroll">
            {logos.map((logo, index) => (
              <div key={`logo-1-${index}`} className="flex items-center justify-center w-[150px] h-[150px] mx-8">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-32 max-w-full w-auto h-32 object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
            ))}
          </div>

          {/* Second set of logos (duplicate for seamless loop) */}
          <div className="flex animate-infinite-scroll" aria-hidden="true">
            {logos.map((logo, index) => (
              <div key={`logo-2-${index}`} className="flex items-center justify-center w-[150px] h-[150px] mx-8">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-full max-w-full w-auto h-auto object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoCloud;
