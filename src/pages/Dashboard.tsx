import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import type { Patient } from "../data/patients";

export default function Dashboard() {
    const location = useLocation();
    const navigate = useNavigate();
    
    const userType = location.state?.userType || "";
    const patientData: Patient | null = location.state?.patientData || null;
    const cedula = location.state?.cedula || "";

    const [hasCompanion, setHasCompanion] = useState<boolean | null>(null);
    const [companionName, setCompanionName] = useState("");
    const [companionCedula, setCompanionCedula] = useState("");

    const handleContinueToDiet = () => {
        navigate("/diet-selection", { 
            state: { 
                userType, 
                patientData,
                cedula,
                companion: hasCompanion ? {
                    name: companionName,
                    cedula: companionCedula
                } : null
            } 
        });
    };

    const handleGoBack = () => {
        navigate("/");
    };

    return (
        <div className="">
            <Header />
            <div className="w-full h-screen flex flex-col items-center justify-center bg-gray-100">
                <h1 className="text-3xl font-bold mb-6 text-gray-800">Dashboard</h1>
                
                <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-lg text-center">
                    {userType === "paciente" && patientData ? (
                        <div>
                            <h2 className="text-xl font-semibold mb-4 text-gray-700">
                                Bienvenido, {patientData.nombre}
                            </h2>
                            <div className="bg-blue-50 p-4 rounded-lg mb-6 text-left">
                                <p><strong>Nombre:</strong> {patientData.nombre}</p>
                                <p><strong>Cédula:</strong> {patientData.cedula}</p>
                                <p><strong>Habitación:</strong> {patientData.habitacion}</p>
                                <p><strong>Patología:</strong> {patientData.patologia}</p>
                                <p><strong>Dieta asignada:</strong> {patientData.dieta}</p>
                                {patientData.telefono && <p><strong>Teléfono:</strong> {patientData.telefono}</p>}
                            </div>
                            
                            {/* Pregunta sobre acompañante */}
                            <div className="mb-6">
                                <h3 className="text-lg font-medium mb-4 text-gray-800">
                                    ¿Trajiste algún acompañante?
                                </h3>
                                
                                <div className="space-y-3 mb-4">
                                    <label className="flex items-center justify-center p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-300 transition-colors">
                                        <input
                                            type="radio"
                                            name="hasCompanion"
                                            checked={hasCompanion === false}
                                            onChange={() => setHasCompanion(false)}
                                            className="mr-3 w-4 h-4 text-blue-600"
                                        />
                                        <span className="font-medium text-gray-800">No, vine solo/a</span>
                                    </label>

                                    <label className="flex items-center justify-center p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-300 transition-colors">
                                        <input
                                            type="radio"
                                            name="hasCompanion"
                                            checked={hasCompanion === true}
                                            onChange={() => setHasCompanion(true)}
                                            className="mr-3 w-4 h-4 text-blue-600"
                                        />
                                        <span className="font-medium text-gray-800">Sí, traje acompañante</span>
                                    </label>
                                </div>
                                
                                {hasCompanion === true && (
                                    <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                                        <h4 className="font-medium text-gray-700">Datos del acompañante:</h4>
                                        <input
                                            type="text"
                                            placeholder="Nombre completo del acompañante"
                                            value={companionName}
                                            onChange={(e) => setCompanionName(e.target.value)}
                                            className="w-full border border-gray-300 rounded-lg p-3 focus:border-blue-500 focus:outline-none"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Cédula del acompañante"
                                            value={companionCedula}
                                            onChange={(e) => setCompanionCedula(e.target.value.replace(/\D/g, ''))}
                                            className="w-full border border-gray-300 rounded-lg p-3 focus:border-blue-500 focus:outline-none"
                                            maxLength={10}
                                        />
                                    </div>
                                )}
                            </div>
                            
                            <p className="text-gray-600 mb-6">
                                Tu dieta ha sido asignada automáticamente según tu patología.
                            </p>
                        </div>
                    ) : userType === "acompañante" ? (
                        <div>
                            <h2 className="text-xl font-semibold mb-4 text-gray-700">
                                Bienvenido, Acompañante
                            </h2>
                            <div className="bg-green-50 p-4 rounded-lg mb-6">
                                <p><strong>Cédula:</strong> {cedula}</p>
                                <p><strong>Tipo:</strong> Acompañante</p>
                                <p><strong>Dieta:</strong> Libre</p>
                            </div>
                            <p className="text-gray-600 mb-6">
                                Como acompañante, puedes elegir libremente de todas las opciones de menú disponibles.
                            </p>
                        </div>
                    ) : (
                        <div>
                            <h2 className="text-xl font-semibold mb-4 text-red-600">
                                Error de acceso
                            </h2>
                            <p className="text-gray-600 mb-6">
                                No se encontró información válida. Por favor, ingresa nuevamente desde el inicio.
                            </p>
                        </div>
                    )}

                    <div className="space-x-4">
                        <button
                            onClick={handleGoBack}
                            className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors mr-3"
                        >
                            Volver al inicio
                        </button>
                        {(userType === "paciente" || userType === "acompañante") && (
                            <button
                                onClick={handleContinueToDiet}
                                disabled={userType === "paciente" && hasCompanion === null}
                                className={`px-6 py-2 rounded-lg transition-colors ${
                                    (userType === "acompañante" || hasCompanion !== null)
                                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                                }`}
                            >
                                {userType === "paciente" ? "Seleccionar Menú" : "Seleccionar Menú Libre"}
                            </button>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}