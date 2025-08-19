import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { findPatientByCedula } from "../data/patients";
import { FaUserMd, FaClipboardCheck, FaShieldAlt } from 'react-icons/fa';

export default function Home() {
    const navigate = useNavigate();
    const location = useLocation();
    const [cedula, setCedula] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    // Verificar si hay mensaje de éxito en el state
    useEffect(() => {
        if (location.state?.success) {
            setSuccessMessage(location.state.message);
            // Limpiar el state después de mostrar el mensaje
            navigate(location.pathname, { replace: true });
        }
    }, [location.state, navigate]);

    const handleSubmit = async () => {
        if (!cedula.trim()) {
            setError("Por favor ingrese su número de cédula");
            return;
        }

        if (cedula.trim().length < 7) {
            setError("La cédula debe tener al menos 7 dígitos");
            return;
        }

        setIsLoading(true);
        setError("");

        // Simular un pequeño delay para mostrar loading
        setTimeout(() => {
            const patient = findPatientByCedula(cedula.trim());
            
            if (patient) {
                // Es un paciente registrado
                navigate("/dashboard", { 
                    state: { 
                        userType: "paciente", 
                        patientData: patient 
                    } 
                });
            } else {
                // No es un paciente registrado, es acompañante
                navigate("/dashboard", { 
                    state: { 
                        userType: "acompañante", 
                        cedula: cedula.trim() 
                    } 
                });
            }
            setIsLoading(false);
        }, 800);
    };

    const handleCedulaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\D/g, ''); // Solo números
        setCedula(value);
        setError("");
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSubmit();
        }
    };
    return (
        <main>
            <Header />
            <div className="w-full flex flex-col lg:flex-row min-h-screen">
                {/* Sección de Login - Responsive */}
                <div className="w-full lg:w-1/2 min-h-screen flex flex-col items-center justify-items-start  bg-gray-50 p-4">
                <div className="w-4/5 mx-auto h-auto my-10 self-start">
                    <img src="./src/assets/logo.png" alt="" className="object-contain "/>
                </div>
                    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl w-full max-w-md border-l-4 border-[#267ebe]">
                        <div className="text-center mb-6 md:mb-8">
                            <h1 className="text-2xl md:text-3xl font-bold text-[#267ebe] mb-2">Bienvenido</h1>
                            <p className="text-gray-600 text-sm md:text-base">Clínica Especializada La Concepción</p>
                            <p className="text-white/30 text-xs md:text-sm font-medium">Sistema de Dietas Hospitalarias</p>
                        </div>

                        {/* Mensaje de éxito */}
                        {successMessage && (
                            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                                <div className="flex items-center">
                                    <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <p className="text-green-800 text-sm font-medium">{successMessage}</p>
                                </div>
                            </div>
                        )}
                        
                        <div className="space-y-4 md:space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Número de Cédula
                                </label>
                                <input 
                                    type="text" 
                                    value={cedula}
                                    onChange={handleCedulaChange}
                                    onKeyPress={handleKeyPress}
                                    placeholder="Ingrese su número de cédula" 
                                    className="w-full border-2 border-gray-200 rounded-lg h-12 p-4 focus:border-blue-500 focus:outline-none transition-colors text-base"
                                    maxLength={10}
                                    disabled={isLoading}
                                />
                                {error && (
                                    <p className="text-red-500 text-sm mt-2 flex items-center">
                                        <svg className="w-4 h-4 mr-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                        </svg>
                                        {error}
                                    </p>
                                )}
                            </div>
                            
                            <button  
                                onClick={handleSubmit} 
                                disabled={isLoading || !cedula.trim()}
                                className={`w-full h-12 rounded-lg font-medium transition-all duration-200 ${
                                    isLoading || !cedula.trim()
                                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                        : "bg-[#267ebe] hover:bg-[#1e5a8c] text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                                }`}
                            >
                                {isLoading ? (
                                    <div className="flex items-center justify-center">
                                        <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin mr-2"></div>
                                        Verificando...
                                    </div>
                                ) : (
                                    "Ingresar al Sistema"
                                )}
                            </button>
                        </div>
                        
                        <div className="mt-6 md:mt-8 p-3 md:p-4 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-600 text-center leading-relaxed">
                                💡 <strong>Tip:</strong> Si eres paciente registrado, ingresa tu cédula. 
                                Si eres acompañante, usa cualquier otra cédula.
                            </p>
                        </div>
                    </div>
                </div>
                
                {/* Sección Informativa - Hidden en móvil, visible en desktop */}
                <div className="hidden lg:flex w-1/2 h-screen flex-col items-center justify-center bg-gray-100">
                    <div className="text-center p-8">
                        <div className="w-24 h-24 md:w-32 md:h-32 bg-[#94b822] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                            <FaUserMd className="w-12 h-12 md:w-16 md:h-16 text-white" />
                        </div>
                        <h2 className="text-xl md:text-2xl font-bold text-[#267ebe] mb-4">Sistema Inteligente</h2>
                        <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-md">
                            Nuestro sistema asigna automáticamente la dieta adecuada según tu patología, 
                            garantizando una alimentación segura y personalizada durante tu estancia hospitalaria.
                        </p>
                        
                        <div className="mt-8 grid grid-cols-1 gap-4 max-w-sm mx-auto">
                            <div className="flex items-center justify-center space-x-3 p-3 bg-white/80 rounded-lg">
                                <div className="w-8 h-8 bg-[#94b822] rounded-full flex items-center justify-center">
                                    <FaClipboardCheck className="w-4 h-4 text-white" />
                                </div>
                                <span className="text-sm font-medium text-gray-700">Dietas Personalizadas</span>
                            </div>
                            
                            <div className="flex items-center justify-center space-x-3 p-3 bg-white/80 rounded-lg">
                                <div className="w-8 h-8 bg-[#267ebe] rounded-full flex items-center justify-center">
                                    <FaShieldAlt className="w-4 h-4 text-white" />
                                </div>
                                <span className="text-sm font-medium text-gray-700">Control de Calidad</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Información móvil - Solo visible en móvil */}
                <div className="lg:hidden w-full p-6 bg-gray-50 border-t-2 border-[#94b822]">
                    <div className="text-center">
                        <h3 className="text-lg font-semibold text-[#267ebe] mb-2">Clínica Especializada La Concepción</h3>
                        <p className="text-sm text-gray-600">
                            Sistema inteligente de dietas personalizado según tu patología
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </main>

    )
}