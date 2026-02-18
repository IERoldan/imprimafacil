
import React from 'react';

const WHATSAPP_NUMBER = '5493816719988';

const servicesData = [
  {
    id: 'mantenimiento',
    title: 'Mantenimiento Preventivo',
    description: 'Evita paradas inesperadas con nuestros planes mensuales de revisión y limpieza profunda.',
    icon: 'settings_suggest',
    buttonText: 'Consultar planes',
  },
  {
    id: 'plotters',
    title: 'Reparación de Plotters',
    description: 'Especialistas en gran formato. HP, Epson, Canon y más marcas. Calibración de color.',
    icon: 'print_disabled',
    buttonText: 'Solicitar visita',
  },
  {
    id: 'insumos',
    title: 'Venta de Insumos',
    description: 'Toners originales y alternativos con entrega en 24hs en toda la región norte.',
    icon: 'inventory_2',
    buttonText: 'Consultar insumos',
  },
];

// WA messages kept in JS only, not rendered in the DOM (SEO friendly)
const waMessages: Record<string, string> = {
  mantenimiento: 'Hola, me interesa conocer los planes de mantenimiento preventivo para mi impresora.',
  plotters: 'Hola, necesito servicio técnico para mi plotter. ¿Podrían enviar un técnico?',
  insumos: 'Hola, quiero consultar por insumos/toners para mi impresora.',
};

const handleServiceClick = (serviceId: string) => {
  const msg = waMessages[serviceId] || '';
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
};

const Services: React.FC = () => {
  return (
    <section id="servicios" className="py-20 px-6 bg-bg-light">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-brand-dark mb-4">Servicios Integrales</h2>
          <p className="text-brand-gray max-w-2xl mx-auto">Cubrimos todas las necesidades de impresión de tu empresa, desde el mantenimiento hasta los insumos.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <div key={service.id} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col h-full">
              <div className="w-12 h-12 bg-brand-red/10 rounded-lg flex items-center justify-center text-brand-red mb-6">
                <span className="material-symbols-outlined text-2xl">{service.icon}</span>
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">{service.title}</h3>
              <p className="text-brand-gray text-sm mb-6 leading-relaxed flex-grow">{service.description}</p>
              <button
                onClick={() => handleServiceClick(service.id)}
                className="text-brand-red font-semibold text-sm hover:underline flex items-center gap-1 group w-fit cursor-pointer bg-transparent border-none p-0"
              >
                {service.buttonText}
                <span className="material-symbols-outlined text-sm transform group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
