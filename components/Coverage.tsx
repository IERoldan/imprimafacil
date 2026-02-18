
import React from 'react';

const WHATSAPP_NUMBER = '5493816719988';

const Coverage: React.FC = () => {
  const handleContact = () => {
    const msg = 'Hola, quiero consultar sobre la cobertura en mi zona.';
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section id="cobertura" className="py-20 px-6 bg-bg-light">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-brand-red font-bold tracking-wider text-sm uppercase mb-2 block">Cobertura Regional</span>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Estamos donde nos necesitás</h2>
          <p className="text-brand-gray max-w-2xl mx-auto text-lg">
            Técnicos móviles en Tucumán, Salta y Jujuy. Respuesta rápida en toda la región NOA.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* Left: Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200 min-h-[400px]">
            <iframe
              title="Ubicación ImprimaFácil"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3560.714!2d-65.2044!3d-26.8367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94225c10b5765f3d%3A0x0!2sCatamarca%201196%2C%20San%20Miguel%20de%20Tucum%C3%A1n!5e0!3m2!1ses-419!2sar!4v1708000000000"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Right: Info cards */}
          <div className="flex flex-col gap-5">
            {/* Address card */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-red/10 rounded-lg flex items-center justify-center text-brand-red flex-shrink-0">
                  <span className="material-symbols-outlined text-2xl">apartment</span>
                </div>
                <div>
                  <h3 className="font-bold text-brand-dark text-lg mb-1">Base Operativa</h3>
                  <p className="text-brand-gray text-sm">Catamarca 1196, Oficina 22</p>
                  <p className="text-brand-gray text-sm">San Miguel de Tucumán, Argentina</p>
                </div>
              </div>
            </div>

            {/* Coverage zones */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-brand-dark text-lg mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-brand-red">map</span>
                Zonas de cobertura
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0"></span>
                  <span className="text-brand-dark font-medium text-sm">Tucumán — Capital y alrededores</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0"></span>
                  <span className="text-brand-dark font-medium text-sm">Salta — Parques industriales</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0"></span>
                  <span className="text-brand-dark font-medium text-sm">Jujuy — Zonas mineras y comerciales</span>
                </div>
              </div>
            </div>

            {/* Schedule & contact */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <span className="material-symbols-outlined text-brand-red">schedule</span>
                  <span className="text-sm text-brand-dark font-medium">Lun - Vie · 8:00 a 18:00</span>
                </div>
                <div className="flex items-center gap-3 flex-1">
                  <span className="material-symbols-outlined text-brand-red">call</span>
                  <a href="tel:+5493816719988" className="text-sm text-brand-dark font-medium hover:text-brand-red transition-colors">+54 9 3816 71-9988</a>
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://www.google.com/maps/place/Catamarca+1196,+T4001KJF+San+Miguel+de+Tucum%C3%A1n,+Tucum%C3%A1n,+Argentina"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-white border-2 border-brand-dark text-brand-dark font-bold py-3 px-6 rounded-lg hover:bg-brand-dark hover:text-white transition-colors text-sm"
              >
                <span className="material-symbols-outlined text-lg">directions</span>
                Cómo llegar
              </a>
              <button
                onClick={handleContact}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-bold py-3 px-6 rounded-lg shadow-md transition-colors text-sm cursor-pointer border-none"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                Consultar cobertura
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Coverage;
