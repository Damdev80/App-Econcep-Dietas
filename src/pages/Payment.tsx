import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import type { Patient } from "../data/patients";
import { foodPrices } from "../data/dietStructure";

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const userType = location.state?.userType || "";
  const patientData: Patient | null = location.state?.patientData || null;
  const selectedMeals = location.state?.selectedMeals || {};
  const total = location.state?.total || 0;
  const companion = location.state?.companion || null;

  // Redireccionar si no es acompañante
  if (userType !== "acompañante") {
    navigate("/", { 
      state: { 
        success: true, 
        message: "Acceso no autorizado. Solo acompañantes pueden realizar pagos." 
      } 
    });
    return null;
  }

  const [paymentMethod, setPaymentMethod] = useState<"card" | "cash" | "transfer" | null>(null);
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Función para formatear precios
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0; i < match.length; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const handlePayment = async () => {
    if (!paymentMethod) return;

    if (paymentMethod === "card") {
      if (!cardNumber || !expiryDate || !cvv || !cardName) {
        alert("Por favor completa todos los campos de la tarjeta");
        return;
      }
    }

    setIsProcessing(true);

    // Simular procesamiento de pago
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
    }, 3000);
  };

  if (showSuccess) {
    return (
      <div>
        <Header />
        <div className="min-h-screen bg-gray-100 py-8">
          <div className="max-w-2xl mx-auto px-4">
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              
              <h1 className="text-3xl font-bold text-green-600 mb-4">¡Pago Exitoso!</h1>
              <p className="text-xl text-gray-700 mb-6">Tu pago como acompañante ha sido procesado correctamente</p>
              
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Resumen del Pedido</h3>
                <div className="text-left mb-4">
                  <p><strong>Tipo de usuario:</strong> Acompañante</p>
                  {patientData && (
                    <>
                      <p><strong>Acompañando a:</strong> {patientData.nombre}</p>
                      <p><strong>Habitación:</strong> {patientData.habitacion}</p>
                    </>
                  )}
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">{formatPrice(total)}</p>
                  <p className="text-sm text-gray-500">Método: {
                    paymentMethod === "card" ? "Tarjeta de Crédito" :
                    paymentMethod === "cash" ? "Efectivo" : "Transferencia"
                  }</p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-gray-600">
                  Tus comidas como acompañante serán entregadas según los horarios establecidos del hospital.
                </p>
                <p className="text-gray-600">
                  Las comidas del paciente están incluidas en el copago hospitalario.
                </p>
                <p className="text-gray-600">
                  Número de orden: <span className="font-mono bg-gray-100 px-2 py-1 rounded">
                    #{Math.random().toString(36).substr(2, 9).toUpperCase()}
                  </span>
                </p>
              </div>

              <div className="flex justify-center space-x-4 mt-8">
                <button
                  onClick={() => navigate('/')}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Volver al Inicio
                </button>
                <button
                  onClick={() => window.print()}
                  className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Imprimir Recibo
                </button>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Header />
      <div className="min-h-screen bg-gray-100 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Resumen del Pedido */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Resumen del Pedido - Acompañante</h2>
              
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <h3 className="text-lg font-semibold text-blue-800 mb-2">Información del Servicio</h3>
                <p><strong>Tipo de usuario:</strong> Acompañante</p>
                <p><strong>Comidas incluidas:</strong> Desayuno, Almuerzo y Cena</p>
                {patientData && (
                  <p><strong>Acompañando a:</strong> {patientData.nombre} - Habitación {patientData.habitacion}</p>
                )}
              </div>

              <div className="space-y-4">
                {/* Desayuno */}
                <div className="border-b pb-4">
                  <h4 className="font-semibold text-orange-700 mb-2">🍳 Desayuno</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>{selectedMeals.desayuno?.proteina}</span>
                      <span>{formatPrice(foodPrices[selectedMeals.desayuno?.proteina] || 0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{selectedMeals.desayuno?.acompañante}</span>
                      <span>{formatPrice(foodPrices[selectedMeals.desayuno?.acompañante] || 0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{selectedMeals.desayuno?.bebida}</span>
                      <span>{formatPrice(foodPrices[selectedMeals.desayuno?.bebida] || 0)}</span>
                    </div>
                  </div>
                </div>

                {/* Almuerzo */}
                <div className="border-b pb-4">
                  <h4 className="font-semibold text-red-700 mb-2">🍲 Almuerzo</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>{selectedMeals.almuerzo?.proteina}</span>
                      <span>{formatPrice(foodPrices[selectedMeals.almuerzo?.proteina] || 0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{selectedMeals.almuerzo?.acompañante}</span>
                      <span>{formatPrice(foodPrices[selectedMeals.almuerzo?.acompañante] || 0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{selectedMeals.almuerzo?.bebida}</span>
                      <span>{formatPrice(foodPrices[selectedMeals.almuerzo?.bebida] || 0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{selectedMeals.almuerzo?.sopa}</span>
                      <span>{formatPrice(foodPrices[selectedMeals.almuerzo?.sopa] || 0)}</span>
                    </div>
                  </div>
                </div>

                {/* Cena */}
                <div className="border-b pb-4">
                  <h4 className="font-semibold text-purple-700 mb-2">🌙 Cena</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>{selectedMeals.cena?.proteina}</span>
                      <span>{formatPrice(foodPrices[selectedMeals.cena?.proteina] || 0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{selectedMeals.cena?.acompañante}</span>
                      <span>{formatPrice(foodPrices[selectedMeals.cena?.acompañante] || 0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{selectedMeals.cena?.bebida}</span>
                      <span>{formatPrice(foodPrices[selectedMeals.cena?.bebida] || 0)}</span>
                    </div>
                  </div>
                </div>

                {/* Total */}
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-gray-800">Total a Pagar:</span>
                    <span className="text-2xl font-bold text-green-600">{formatPrice(total)}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    * Las comidas del paciente están cubiertas por el copago hospitalario
                  </p>
                </div>
              </div>
            </div>

            {/* Métodos de Pago */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Método de Pago</h2>

              {/* Selección de método */}
              <div className="space-y-4 mb-6">
                <div 
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === "card" ? "border-blue-500 bg-blue-50" : "border-gray-200"
                  }`}
                  onClick={() => setPaymentMethod("card")}
                >
                  <div className="flex items-center space-x-3">
                    <input 
                      type="radio" 
                      checked={paymentMethod === "card"} 
                      onChange={() => setPaymentMethod("card")}
                      className="text-blue-600"
                    />
                    <span className="text-lg">💳 Tarjeta de Crédito/Débito</span>
                  </div>
                </div>

                <div 
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === "cash" ? "border-blue-500 bg-blue-50" : "border-gray-200"
                  }`}
                  onClick={() => setPaymentMethod("cash")}
                >
                  <div className="flex items-center space-x-3">
                    <input 
                      type="radio" 
                      checked={paymentMethod === "cash"} 
                      onChange={() => setPaymentMethod("cash")}
                      className="text-blue-600"
                    />
                    <span className="text-lg">💵 Efectivo</span>
                  </div>
                </div>

                <div 
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === "transfer" ? "border-blue-500 bg-blue-50" : "border-gray-200"
                  }`}
                  onClick={() => setPaymentMethod("transfer")}
                >
                  <div className="flex items-center space-x-3">
                    <input 
                      type="radio" 
                      checked={paymentMethod === "transfer"} 
                      onChange={() => setPaymentMethod("transfer")}
                      className="text-blue-600"
                    />
                    <span className="text-lg">🏦 Transferencia Bancaria</span>
                  </div>
                </div>
              </div>

              {/* Formulario de tarjeta */}
              {paymentMethod === "card" && (
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Número de Tarjeta
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      placeholder="1234 5678 9012 3456"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      maxLength={19}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Fecha de Vencimiento
                      </label>
                      <input
                        type="text"
                        value={expiryDate}
                        onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                        placeholder="MM/YY"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        maxLength={5}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').substring(0, 4))}
                        placeholder="123"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        maxLength={4}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre en la Tarjeta
                    </label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="Juan Pérez"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              )}

              {/* Información para otros métodos */}
              {paymentMethod === "cash" && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                  <p className="text-yellow-800">
                    📍 Puedes pagar en efectivo en la recepción del hospital. 
                    Presenta tu número de orden al personal administrativo.
                  </p>
                </div>
              )}

              {paymentMethod === "transfer" && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <h4 className="font-semibold text-blue-800 mb-2">Datos para Transferencia:</h4>
                  <div className="text-blue-700 text-sm space-y-1">
                    <p><strong>Banco:</strong> Banco de Colombia</p>
                    <p><strong>Cuenta:</strong> 123-456-789-00</p>
                    <p><strong>Titular:</strong> Clínica Especializada La Concepción</p>
                    <p><strong>NIT:</strong> 800.123.456-7</p>
                  </div>
                </div>
              )}

              {/* Botones de acción */}
              <div className="flex space-x-4">
                <button
                  onClick={() => navigate(-1)}
                  className="flex-1 px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Volver
                </button>
                <button
                  onClick={handlePayment}
                  disabled={!paymentMethod || isProcessing}
                  className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-colors ${
                    !paymentMethod || isProcessing
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-green-600 text-white hover:bg-green-700"
                  }`}
                >
                  {isProcessing ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                      <span>Procesando...</span>
                    </div>
                  ) : (
                    `Pagar ${formatPrice(total)}`
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
