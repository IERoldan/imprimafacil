
import React from 'react';

const PrivacidadPage: React.FC = () => {
    return (
        <div className="max-w-3xl mx-auto px-6 py-16">
            <a href="/" className="inline-flex items-center gap-1 text-brand-red font-semibold text-sm mb-8 hover:underline">
                <span className="material-symbols-outlined text-sm">arrow_back</span>
                Volver al inicio
            </a>

            <h1 className="text-3xl font-extrabold text-brand-dark mb-2">Política de Privacidad</h1>
            <p className="text-sm text-gray-400 mb-10">Última actualización: Febrero 2026</p>

            <div className="prose prose-sm max-w-none text-brand-gray space-y-6 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-brand-dark [&_h2]:mt-8 [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_a]:text-brand-red [&_a]:underline [&_strong]:text-brand-dark">
                <p><strong>ImprimaFácil</strong> con domicilio en Catamarca 1196, Of. 22, San Miguel de Tucumán, Tucumán, Argentina, se compromete a proteger la privacidad de los usuarios de este sitio web, conforme a la <strong>Ley N° 25.326 de Protección de Datos Personales</strong> y su Decreto Reglamentario 1558/2001.</p>

                <h2>1. Datos que recopilamos</h2>
                <p>Podemos recopilar los siguientes datos personales cuando utilizás nuestro sitio:</p>
                <ul>
                    <li><strong>Datos proporcionados voluntariamente:</strong> nombre, número de teléfono, dirección de correo electrónico y detalles del equipo, cuando nos contactás a través del chat o WhatsApp.</li>
                    <li><strong>Datos de navegación:</strong> dirección IP, tipo de navegador, páginas visitadas, duración de la sesión y datos similares, recopilados a través de cookies y herramientas de analítica.</li>
                </ul>

                <h2>2. Finalidad del tratamiento</h2>
                <p>Tus datos personales serán utilizados exclusivamente para:</p>
                <ul>
                    <li>Responder consultas y solicitudes de servicio técnico.</li>
                    <li>Coordinar visitas de técnicos a tu domicilio u oficina.</li>
                    <li>Enviar presupuestos y comunicaciones relacionadas al servicio solicitado.</li>
                    <li>Mejorar la experiencia de usuario en nuestro sitio web.</li>
                    <li>Realizar análisis estadísticos internos anónimos.</li>
                </ul>

                <h2>3. Cookies</h2>
                <p>Nuestro sitio utiliza cookies. Al visitar el sitio, se te presenta un banner donde podés elegir aceptar o configurar las categorías:</p>
                <ul>
                    <li><strong>Esenciales:</strong> necesarias para el funcionamiento del sitio. No se pueden desactivar.</li>
                    <li><strong>Analíticas (Google Analytics):</strong> nos permiten comprender cómo se usa el sitio para mejorarlo. Solo se activan con tu consentimiento.</li>
                    <li><strong>Marketing (Facebook Pixel):</strong> permiten personalizar anuncios en redes sociales. Solo se activan con tu consentimiento.</li>
                </ul>
                <p>Podés modificar tus preferencias en cualquier momento eliminando las cookies de tu navegador.</p>

                <h2>4. Cesión de datos</h2>
                <p>No vendemos, alquilamos ni compartimos tus datos personales con terceros, salvo:</p>
                <ul>
                    <li>Cuando sea necesario para prestar el servicio solicitado.</li>
                    <li>Cuando lo exija una autoridad judicial o administrativa competente.</li>
                    <li>Con proveedores de servicios tecnológicos (Google, Meta) únicamente cuando hayas dado tu consentimiento.</li>
                </ul>

                <h2>5. Seguridad</h2>
                <p>Adoptamos medidas técnicas y organizativas razonables para proteger tus datos contra acceso no autorizado, alteración, divulgación o destrucción.</p>

                <h2>6. Tus derechos (Ley 25.326)</h2>
                <p>Como titular de datos personales, tenés derecho a:</p>
                <ul>
                    <li><strong>Acceso:</strong> solicitarnos información sobre los datos que tenemos sobre vos.</li>
                    <li><strong>Rectificación:</strong> corregir datos inexactos o incompletos.</li>
                    <li><strong>Supresión:</strong> solicitar la eliminación de tus datos cuando ya no sean necesarios.</li>
                    <li><strong>Oposición:</strong> oponerte al tratamiento de tus datos en cualquier momento.</li>
                </ul>
                <p>Para ejercer estos derechos, escribinos a <a href="mailto:contacto@imprimafacil.com">contacto@imprimafacil.com</a> o por WhatsApp al <a href="https://wa.me/5493816719988">+54 9 3816 71-9988</a>.</p>

                <h2>7. Autoridad de control</h2>
                <p>La <strong>Agencia de Acceso a la Información Pública (AAIP)</strong> es el órgano de control de la Ley 25.326. Para más información: <a href="https://www.argentina.gob.ar/aaip" target="_blank" rel="noopener noreferrer">www.argentina.gob.ar/aaip</a>.</p>

                <h2>8. Modificaciones</h2>
                <p>Nos reservamos el derecho de modificar esta política en cualquier momento. Los cambios serán publicados en esta página con la fecha de actualización.</p>

                <h2>9. Contacto</h2>
                <ul>
                    <li><strong>Email:</strong> <a href="mailto:contacto@imprimafacil.com">contacto@imprimafacil.com</a></li>
                    <li><strong>WhatsApp:</strong> <a href="https://wa.me/5493816719988">+54 9 3816 71-9988</a></li>
                    <li><strong>Dirección:</strong> Catamarca 1196, Of. 22, San Miguel de Tucumán, Tucumán, Argentina.</li>
                </ul>
            </div>
        </div>
    );
};

export default PrivacidadPage;
