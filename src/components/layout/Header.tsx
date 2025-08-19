
import { FaHospitalAlt } from 'react-icons/fa';
import { IoAccessibilitySharp } from "react-icons/io5";

export default function Header(){
   
    
    
    return (
        <header className="w-full bg-[#267ebe] text-white shadow-lg">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo y título */}
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-[#94b822] rounded-lg flex items-center justify-center">
                            <FaHospitalAlt className="w-6 h-6 text-[#fff]" />
                        </div>
                        <div>
                            <h1 className="text-lg md:text-xl font-bold text-[#fff]">Clínica Especializada La Concepción</h1>
                            <p className="text-white/80 text-xs md:text-sm">Sincelejo - Sistema de Dietas</p>
                        </div>
                    </div>
                    
                    {/* Navegación */}
                   
                    
                    {/* Información de servicio */}
                    <div className="hidden lg:flex items-center space-x-4 text-blue-200">
                        <div className="text-right">
                            <div className="text-sm font-medium">Servicio 24/7</div>
                            <div className="text-xs">Atención Nutricional</div>
                        </div>
                        <div className="w-8 h-8 bg-[#94b822] rounded-full flex items-center justify-center">
                            <IoAccessibilitySharp className="w-5 h-5 text-white" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}