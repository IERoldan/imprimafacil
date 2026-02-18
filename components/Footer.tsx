
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-footer-bg text-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-6 text-white">
            <div className="w-8 h-8 rounded bg-brand-red flex items-center justify-center">
              <img src="/public/logos/imprimafacil_logo.webp" alt="ImprimaFácil Logo" className="w-10 h-10 object-contain" />
            </div>
            <span className="text-xl tracking-tight uppercase">
              <span className="font-normal">Imprima</span><span className="font-semibold">Fácil</span>
            </span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Especialistas en soluciones de impresión para el NOA. Servicio técnico oficial y venta de insumos.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4 uppercase text-sm tracking-wider">Servicios</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a className="hover:text-brand-red transition-colors" href="#servicios">Reparaciones</a></li>
            <li><a className="hover:text-brand-red transition-colors" href="#servicios">Mantenimiento</a></li>
            <li><a className="hover:text-brand-red transition-colors" href="#servicios">Insumos</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4 uppercase text-sm tracking-wider">Empresa</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a className="hover:text-brand-red transition-colors" href="#cobertura">Cobertura</a></li>
            <li><a className="hover:text-brand-red transition-colors" href="https://wa.me/5493816719988" target="_blank" rel="noopener noreferrer">Contacto</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4 uppercase text-sm tracking-wider">Contacto</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-brand-red text-lg">location_on</span>
              <span>Catamarca 1196, Of. 22<br />San Miguel de Tucumán</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-brand-red text-lg">call</span>
              <a href="tel:+5493816719988" className="hover:text-white transition-colors">+54 9 3816 71-9988</a>
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-brand-red text-lg">mail</span>
              <a href="mailto:contacto@imprimafacil.com" className="hover:text-white transition-colors">contacto@imprimafacil.com</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p>© {new Date().getFullYear()} ImprimaFácil. Todos los derechos reservados.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <Link className="hover:text-white transition-colors" to="/privacidad">Privacidad</Link>
          <Link className="hover:text-white transition-colors" to="/terminos">Términos</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
