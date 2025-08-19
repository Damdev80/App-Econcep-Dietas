import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaHeart } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="w-full bg-[#267ebe] text-white">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-lg font-bold mb-4 text-[#94b822]">Clínica Especializada La Concepción</h3>
                        <p className="text-white/80 mb-4">
                            Sistema integral de gestión de dietas hospitalarias,
                            diseñado para garantizar la mejor atención nutricional
                            a nuestros pacientes y acompañantes en Sincelejo.
                        </p>
                        <div className="flex items-center space-x-4 text-white/80">
                            <div className="flex items-center space-x-2">
                                <FaMapMarkerAlt className="w-4 h-4" />
                                <span className="text-sm">Sincelejo, Sucre - Colombia</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-md font-semibold mb-4">Contacto</h4>
                        <ul className="space-y-2 text-white/80">
                            <li className="flex items-center space-x-2">
                                <FaPhone className="w-4 h-4" />
                                <span className="text-sm">(+57) 5 282-4567</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <FaEnvelope className="w-4 h-4" />
                                <span className="text-sm">nutricion@clinicaconcepcion.com</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <FaClock className="w-4 h-4" />
                                <span className="text-sm">24/7 Disponible</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-md font-semibold mb-4">Servicios</h4>
                        <ul className="space-y-2 text-white/80 text-sm">
                            <li> Dietas Especializadas</li>
                            <li> Consulta Nutricional</li>
                            <li> Menús Personalizados</li>
                            <li> Asesoría Dietética</li>
                        </ul>
                    </div>
                </div>

                <hr className="border-white/30 my-6" />
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <p className="text-white/70 text-sm">
                        &copy; {new Date().getFullYear()} Clínica Especializada La Concepción. Todos los derechos reservados.
                    </p>
                    <div className="flex items-center space-x-4 mt-4 md:mt-0">
                        <span className="text-white/70 text-sm">Desarrollado con</span>
                        <div className="flex items-center space-x-1">
                            <FaHeart className="w-4 h-4 text-red-300" />
                            <span className="text-white/70 text-sm">para nuestros pacientes</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
