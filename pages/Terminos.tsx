
import React from 'react';

const TerminosPage: React.FC = () => {
    return (
        <div className="max-w-3xl mx-auto px-6 py-16">
            <a href="/" className="inline-flex items-center gap-1 text-brand-red font-semibold text-sm mb-8 hover:underline">
                <span className="material-symbols-outlined text-sm">arrow_back</span>
                Volver al inicio
            </a>

            <h1 className="text-3xl font-extrabold text-brand-dark mb-2">Términos y Condiciones</h1>
            <p className="text-sm text-gray-400 mb-10">Última actualización: Febrero 2026</p>

            <div className="prose prose-sm max-w-none text-brand-gray space-y-6 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-brand-dark [&_h2]:mt-8 [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_a]:text-brand-red [&_a]:underline [&_strong]:text-brand-dark">
                <p>Los presentes Términos y Condiciones regulan el uso del sitio web de <strong>ImprimaFácil</strong>, operado por ImprimaFácil con domicilio en Catamarca 1196, Of. 22, San Miguel de Tucumán, Tucumán, Argentina. Al acceder y utilizar este sitio, aceptás estos términos en su totalidad.</p>

                <h2>1. Servicios</h2>
                <p>ImprimaFácil ofrece servicios de mantenimiento y reparación de equipos de impresión, venta de insumos y consultoría técnica en las provincias de Tucumán, Salta y Jujuy. El sitio es un medio informativo y de contacto inicial; las condiciones específicas de cada servicio se acuerdan individualmente.</p>

                <h2>2. Uso del sitio</h2>
                <p>Al utilizar este sitio, te comprometés a:</p>
                <ul>
                    <li>No usar el sitio con fines ilícitos o contrarios a la buena fe.</li>
                    <li>No intentar acceder a áreas restringidas del servidor.</li>
                    <li>No introducir virus, malware o código malicioso.</li>
                    <li>Proporcionar información veraz cuando te contactes con nosotros.</li>
                </ul>

                <h2>3. Asistente virtual (Chatbot)</h2>
                <p>El sitio incluye un asistente virtual impulsado por inteligencia artificial. Este asistente tiene fines comerciales y <strong>no constituye asesoramiento técnico profesional</strong>. Las respuestas generadas son aproximadas y no reemplazan el diagnóstico de un técnico certificado. ImprimaFácil no se responsabiliza por acciones tomadas exclusivamente en base a las respuestas del asistente.</p>

                <h2>4. Propiedad intelectual</h2>
                <p>Todo el contenido del sitio (textos, imágenes, logotipos, diseño, código fuente) es propiedad de ImprimaFácil o de sus licenciantes y está protegido por las leyes argentinas de propiedad intelectual (Ley 11.723). Queda prohibida su reproducción, distribución o modificación sin autorización previa por escrito.</p>

                <h2>5. Presupuestos y precios</h2>
                <p>Los presupuestos se elaboran de forma personalizada y se comunican a través de canales directos (WhatsApp, email). Los precios no se publican en el sitio y pueden variar según el servicio, marca del equipo, ubicación y urgencia. Todo presupuesto tiene una validez de <strong>15 días corridos</strong> desde su emisión, salvo que se indique lo contrario.</p>

                <h2>6. Garantía de servicio</h2>
                <p>Cada reparación realizada por ImprimaFácil incluye una garantía de <strong>90 días</strong> sobre la mano de obra y los repuestos instalados, conforme a la Ley 24.240 de Defensa del Consumidor. La garantía no cubre daños por mal uso, manipulación de terceros o causas ajenas a la reparación realizada.</p>

                <h2>7. Limitación de responsabilidad</h2>
                <ul>
                    <li>No nos responsabilizamos por interrupciones temporales del servicio web.</li>
                    <li>No garantizamos la disponibilidad continua del asistente virtual.</li>
                    <li>La información publicada es orientativa y no constituye una oferta contractual vinculante.</li>
                </ul>

                <h2>8. Enlaces a terceros</h2>
                <p>El sitio puede contener enlaces a sitios web de terceros (WhatsApp, Google Maps, redes sociales). No somos responsables del contenido ni de las políticas de privacidad de dichos sitios.</p>

                <h2>9. Ley aplicable y jurisdicción</h2>
                <p>Estos Términos se rigen por las leyes de la <strong>República Argentina</strong>. Cualquier controversia será sometida a los Tribunales Ordinarios de la ciudad de San Miguel de Tucumán, Provincia de Tucumán.</p>

                <h2>10. Defensa del Consumidor</h2>
                <p>En cumplimiento de la <strong>Ley 24.240</strong>, el organismo de aplicación es la Secretaría de Comercio de la Nación. Para reclamos: <a href="https://www.argentina.gob.ar/produccion/defensadelconsumidor" target="_blank" rel="noopener noreferrer">www.argentina.gob.ar/produccion/defensadelconsumidor</a>.</p>

                <h2>11. Modificaciones</h2>
                <p>Nos reservamos el derecho de modificar estos Términos en cualquier momento. El uso continuado del sitio implica la aceptación de los Términos vigentes.</p>

                <h2>12. Contacto</h2>
                <ul>
                    <li><strong>Email:</strong> <a href="mailto:contacto@imprimafacil.com">contacto@imprimafacil.com</a></li>
                    <li><strong>WhatsApp:</strong> <a href="https://wa.me/5493816719988">+54 9 3816 71-9988</a></li>
                    <li><strong>Dirección:</strong> Catamarca 1196, Of. 22, San Miguel de Tucumán, Tucumán, Argentina.</li>
                </ul>
            </div>
        </div>
    );
};

export default TerminosPage;
