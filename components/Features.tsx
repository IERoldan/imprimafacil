
import React from 'react';

const Features: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-brand-dark mb-6">Reparamos tu flujo de trabajo</h2>
            <p className="text-brand-gray mb-8 text-lg">Nuestro proceso técnico está optimizado para minimizar tu tiempo de inactividad. No somos solo técnicos, somos socios estratégicos.</p>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center text-brand-red">
                  <span className="material-symbols-outlined">bolt</span>
                </div>
                <div>
                  <h3 className="font-bold text-brand-dark text-lg">Diagnóstico Rápido</h3>
                  <p className="text-sm text-brand-gray mt-1">Identificamos el fallo en minutos vía remota o presencial.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center text-brand-red">
                  <span className="material-symbols-outlined">build</span>
                </div>
                <div>
                  <h3 className="font-bold text-brand-dark text-lg">Reparación In-Situ</h3>
                  <p className="text-sm text-brand-gray mt-1">Técnicos certificados van a tu empresa con los repuestos.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center text-brand-red">
                  <span className="material-symbols-outlined">verified_user</span>
                </div>
                <div>
                  <h3 className="font-bold text-brand-dark text-lg">Garantía Asegurada</h3>
                  <p className="text-sm text-brand-gray mt-1">Cada reparación incluye garantía de servicio de 90 días.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative h-full min-h-[400px]">
            <div className="absolute inset-0 bg-gray-100 rounded-2xl transform rotate-2"></div>
            <img 
              alt="Técnico reparando impresora" 
              className="relative rounded-2xl shadow-xl w-full h-full object-cover border border-gray-100" 
              src="public/img/impresora.webp"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
