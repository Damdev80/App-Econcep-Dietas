import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import type { Patient } from "../data/patients";
import { dietPlansStructured, type MealStructure, foodPrices } from '../data/dietStructure';

type MealTime = "desayuno" | "almuerzo" | "cena";
type ComponentType = "proteina" | "acompañante" | "bebida" | "sopa";

export default function DietSelection() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const userType = location.state?.userType || "paciente";
  const patientData: Patient | null = location.state?.patientData || null;
  const companion = location.state?.companion || null;
  
  // Determinar la dieta automáticamente
  const assignedDiet = patientData ? patientData.dieta : "Normal";
  
  const [currentMeal, setCurrentMeal] = useState<MealTime>("desayuno");
  const [currentComponent, setCurrentComponent] = useState<ComponentType>("proteina");
  
  const [selectedMeals, setSelectedMeals] = useState<{
    desayuno: { proteina: string; acompañante: string; bebida: string };
    almuerzo: { proteina: string; acompañante: string; bebida: string; sopa: string };
    cena: { proteina: string; acompañante: string; bebida: string };
  }>({
    desayuno: { proteina: "", acompañante: "", bebida: "" },
    almuerzo: { proteina: "", acompañante: "", bebida: "", sopa: "" },
    cena: { proteina: "", acompañante: "", bebida: "" }
  });
  
  const [currentStep, setCurrentStep] = useState<"meal-selection" | "confirmation">("meal-selection");

  const handleComponentSelection = (item: string) => {
    setSelectedMeals(prev => ({
      ...prev,
      [currentMeal]: {
        ...prev[currentMeal],
        [currentComponent]: item
      }
    }));
  };

  const getNextComponent = (): ComponentType | null => {
    if (currentMeal === "almuerzo") {
      switch (currentComponent) {
        case "proteina": return "acompañante";
        case "acompañante": return "bebida";
        case "bebida": return "sopa";
        case "sopa": return null;
        default: return null;
      }
    } else {
      switch (currentComponent) {
        case "proteina": return "acompañante";
        case "acompañante": return "bebida";
        case "bebida": return null;
        default: return null;
      }
    }
  };

  const getPreviousComponent = (): ComponentType | null => {
    if (currentMeal === "almuerzo") {
      switch (currentComponent) {
        case "sopa": return "bebida";
        case "bebida": return "acompañante";
        case "acompañante": return "proteina";
        case "proteina": return null;
        default: return null;
      }
    } else {
      switch (currentComponent) {
        case "bebida": return "acompañante";
        case "acompañante": return "proteina";
        case "proteina": return null;
        default: return null;
      }
    }
  };

  const handleNext = () => {
    const nextComponent = getNextComponent();
    if (nextComponent) {
      setCurrentComponent(nextComponent);
    } else {
      // Ir al siguiente meal
      if (currentMeal === "desayuno") {
        setCurrentMeal("almuerzo");
        setCurrentComponent("proteina");
      } else if (currentMeal === "almuerzo") {
        setCurrentMeal("cena");
        setCurrentComponent("proteina");
      } else {
        setCurrentStep("confirmation");
      }
    }
  };

  const handlePrevious = () => {
    const prevComponent = getPreviousComponent();
    if (prevComponent) {
      setCurrentComponent(prevComponent);
    } else {
      // Ir al meal anterior
      if (currentMeal === "almuerzo") {
        setCurrentMeal("desayuno");
        setCurrentComponent("bebida");
      } else if (currentMeal === "cena") {
        setCurrentMeal("almuerzo");
        setCurrentComponent("sopa");
      }
    }
  };

  const getComponentOptions = (mealType: MealTime, componentType: ComponentType) => {
    if (userType === "acompañante") {
      // Acompañante puede elegir de todas las dietas
      const allOptions = new Set<string>();
      Object.values(dietPlansStructured).forEach(plan => {
        const meal = plan[mealType];
        if (componentType === "sopa" && mealType === "almuerzo" && "sopa" in meal) {
          meal.sopa?.forEach(item => allOptions.add(item));
        } else if (componentType in meal) {
          meal[componentType as keyof MealStructure]?.forEach(item => allOptions.add(item));
        }
      });
      return Array.from(allOptions);
    } else {
      // Paciente solo puede elegir de su dieta específica
      const plan = dietPlansStructured[assignedDiet];
      if (!plan) return [];
      
      const meal = plan[mealType];
      if (componentType === "sopa" && mealType === "almuerzo" && "sopa" in meal) {
        return meal.sopa || [];
      } else if (componentType in meal) {
        return meal[componentType as keyof MealStructure] || [];
      }
      return [];
    }
  };

  const getMealTitle = (meal: MealTime) => {
    switch (meal) {
      case "desayuno": return "🍳 Desayuno";
      case "almuerzo": return "🍲 Almuerzo";
      case "cena": return "🌙 Cena";
    }
  };

  const getComponentTitle = (component: ComponentType) => {
    switch (component) {
      case "proteina": return "🥩 Proteína";
      case "acompañante": return "🥙 Acompañante";
      case "bebida": return "🥤 Bebida";
      case "sopa": return "🍜 Sopa";
    }
  };

  const canProceed = () => {
    const current = selectedMeals[currentMeal];
    return current[currentComponent as keyof typeof current] !== "";
  };

  // Función para formatear precios en pesos colombianos
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  };

  // Función para obtener el precio de un item
  const getItemPrice = (item: string) => {
    return foodPrices[item] || 0;
  };

  // Función para calcular el total de todas las comidas seleccionadas
  const calculateTotal = () => {
    let total = 0;
    
    // Desayuno
    total += getItemPrice(selectedMeals.desayuno.proteina);
    total += getItemPrice(selectedMeals.desayuno.acompañante);
    total += getItemPrice(selectedMeals.desayuno.bebida);
    
    // Almuerzo
    total += getItemPrice(selectedMeals.almuerzo.proteina);
    total += getItemPrice(selectedMeals.almuerzo.acompañante);
    total += getItemPrice(selectedMeals.almuerzo.bebida);
    total += getItemPrice(selectedMeals.almuerzo.sopa);
    
    // Cena
    total += getItemPrice(selectedMeals.cena.proteina);
    total += getItemPrice(selectedMeals.cena.acompañante);
    total += getItemPrice(selectedMeals.cena.bebida);
    
    return total;
  };

  if (currentStep === "meal-selection") {
    const componentOptions = getComponentOptions(currentMeal, currentComponent);
    
    return (
      <div>
        <Header />
        <div className="min-h-screen bg-gray-100 py-8">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {userType === "paciente" ? "Selección de Comida" : "Selección de Comida para Acompañante"}
              </h1>
              {patientData && (
                <div className="bg-white rounded-lg p-4 shadow-md mb-6">
                  <h2 className="text-xl font-semibold text-blue-600 mb-2">
                    {userType === "paciente" ? "Tu información" : "Información del paciente"}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                    <p><strong>Nombre:</strong> {patientData.nombre}</p>
                    <p><strong>Habitación:</strong> {patientData.habitacion}</p>
                    <p><strong>Dieta asignada:</strong> 
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-md ml-2 font-medium">
                        {assignedDiet}
                      </span>
                    </p>
                    <p><strong>Patología:</strong> {patientData.patologia}</p>
                  </div>
                  {companion && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <h3 className="font-semibold text-green-600 mb-2">Información del acompañante:</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                        <p><strong>Nombre:</strong> {companion.nombre}</p>
                        <p><strong>Teléfono:</strong> {companion.telefono}</p>
                        <p><strong>Parentesco:</strong> {companion.parentesco}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {/* Indicador de progreso simplificado */}
              <div className="bg-white rounded-lg p-4 shadow-md mb-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-blue-600 mb-2">
                    Armando {getMealTitle(currentMeal).replace(/🍳|🍲|🌙/g, '').trim()}
                  </h3>
                  <p className="text-gray-600">
                    Seleccionando: {getComponentTitle(currentComponent)}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-center mb-2 text-gray-800">
                {getComponentTitle(currentComponent)}
              </h2>
              <p className="text-center text-gray-600 mb-6">
                Selecciona una opción para tu {getComponentTitle(currentComponent).toLowerCase()}
              </p>
              
              {componentOptions.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-600">No hay opciones disponibles para esta categoría.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                  {componentOptions.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleComponentSelection(item)}
                      className={`p-4 rounded-lg border-2 transition-all duration-200 text-left hover:shadow-md ${
                        selectedMeals[currentMeal][currentComponent as keyof typeof selectedMeals[typeof currentMeal]] === item
                          ? 'border-blue-500 bg-blue-50 shadow-md'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-gray-800 font-medium flex-1">{item}</span>
                        <span className="text-blue-600 font-bold text-sm ml-2">
                          {formatPrice(getItemPrice(item))}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              <div className="flex justify-between">
                <button
                  onClick={handlePrevious}
                  className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={currentMeal === "desayuno" && currentComponent === "proteina"}
                >
                  ← Anterior
                </button>

                <button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {currentMeal === "cena" && currentComponent === "bebida" ? "Finalizar" : "Siguiente →"}
                </button>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Confirmation step
  return (
    <div>
      <Header />
      <div className="min-h-screen bg-gray-100 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-3xl font-bold text-center mb-8 text-[#267ebe]">
               ¡Selección de comidas completada!
            </h1>
            
            {patientData && (
              <div className="bg-blue-50 rounded-lg p-6 mb-8">
                <h2 className="text-xl font-semibold text-blue-800 mb-4">Información del pedido</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <p><strong>Paciente:</strong> {patientData.nombre}</p>
                  <p><strong>Habitación:</strong> {patientData.habitacion}</p>
                  <p><strong>Dieta:</strong> {assignedDiet}</p>
                  <p><strong>Usuario:</strong> {userType === "paciente" ? "Paciente" : "Acompañante"}</p>
                </div>
                {companion && (
                  <div className="mt-4 pt-4 border-t border-blue-200">
                    <p><strong>Acompañante:</strong> {companion.nombre} ({companion.parentesco})</p>
                  </div>
                )}
              </div>
            )}

            <div className="space-y-6">
              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-orange-800 mb-4 flex items-center justify-between">
                  <span>🍳 Desayuno</span>
                  <span className="text-lg">
                    {formatPrice(
                      getItemPrice(selectedMeals.desayuno.proteina) + 
                      getItemPrice(selectedMeals.desayuno.acompañante) + 
                      getItemPrice(selectedMeals.desayuno.bebida)
                    )}
                  </span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="font-medium text-gray-700">Proteína:</p>
                    <p className="text-gray-600">{selectedMeals.desayuno.proteina}</p>
                    <p className="text-sm text-gray-500">{formatPrice(getItemPrice(selectedMeals.desayuno.proteina))}</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-700">Acompañante:</p>
                    <p className="text-gray-600">{selectedMeals.desayuno.acompañante}</p>
                    <p className="text-sm text-gray-500">{formatPrice(getItemPrice(selectedMeals.desayuno.acompañante))}</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-700">Bebida:</p>
                    <p className="text-gray-600">{selectedMeals.desayuno.bebida}</p>
                    <p className="text-sm text-gray-500">{formatPrice(getItemPrice(selectedMeals.desayuno.bebida))}</p>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-red-800 mb-4 flex items-center justify-between">
                  <span>🍲 Almuerzo</span>
                  <span className="text-lg">
                    {formatPrice(
                      getItemPrice(selectedMeals.almuerzo.proteina) + 
                      getItemPrice(selectedMeals.almuerzo.acompañante) + 
                      getItemPrice(selectedMeals.almuerzo.bebida) + 
                      getItemPrice(selectedMeals.almuerzo.sopa)
                    )}
                  </span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <p className="font-medium text-gray-700">Proteína:</p>
                    <p className="text-gray-600">{selectedMeals.almuerzo.proteina}</p>
                    <p className="text-sm text-gray-500">{formatPrice(getItemPrice(selectedMeals.almuerzo.proteina))}</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-700">Acompañante:</p>
                    <p className="text-gray-600">{selectedMeals.almuerzo.acompañante}</p>
                    <p className="text-sm text-gray-500">{formatPrice(getItemPrice(selectedMeals.almuerzo.acompañante))}</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-700">Bebida:</p>
                    <p className="text-gray-600">{selectedMeals.almuerzo.bebida}</p>
                    <p className="text-sm text-gray-500">{formatPrice(getItemPrice(selectedMeals.almuerzo.bebida))}</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-700">Sopa:</p>
                    <p className="text-gray-600">{selectedMeals.almuerzo.sopa}</p>
                    <p className="text-sm text-gray-500">{formatPrice(getItemPrice(selectedMeals.almuerzo.sopa))}</p>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-purple-800 mb-4 flex items-center justify-between">
                  <span>🌙 Cena</span>
                  <span className="text-lg">
                    {formatPrice(
                      getItemPrice(selectedMeals.cena.proteina) + 
                      getItemPrice(selectedMeals.cena.acompañante) + 
                      getItemPrice(selectedMeals.cena.bebida)
                    )}
                  </span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="font-medium text-gray-700">Proteína:</p>
                    <p className="text-gray-600">{selectedMeals.cena.proteina}</p>
                    <p className="text-sm text-gray-500">{formatPrice(getItemPrice(selectedMeals.cena.proteina))}</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-700">Acompañante:</p>
                    <p className="text-gray-600">{selectedMeals.cena.acompañante}</p>
                    <p className="text-sm text-gray-500">{formatPrice(getItemPrice(selectedMeals.cena.acompañante))}</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-700">Bebida:</p>
                    <p className="text-gray-600">{selectedMeals.cena.bebida}</p>
                    <p className="text-sm text-gray-500">{formatPrice(getItemPrice(selectedMeals.cena.bebida))}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Resumen Total */}
            {userType === "acompañante" ? (
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 mt-6 border-2 border-green-200">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="text-2xl font-bold text-gray-800">Total a Pagar</h4>
                    <p className="text-gray-600 mt-1">Comidas para acompañante</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-green-600">{formatPrice(calculateTotal())}</p>
                    <p className="text-sm text-gray-500">Incluye desayuno, almuerzo y cena</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 mt-6 border-2 border-blue-200">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="text-2xl font-bold text-gray-800">Comidas Incluidas</h4>
                    <p className="text-gray-600 mt-1">Cubiertas por el copago hospitalario</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-blue-600">Sin costo</p>
                    <p className="text-sm text-gray-500">Incluidas en tu tratamiento</p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-center space-x-4 mt-8">
              <button
                onClick={() => {
                  setCurrentStep("meal-selection");
                  setCurrentMeal("desayuno");
                  setCurrentComponent("proteina");
                }}
                className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                Modificar selección
              </button>
              
              {userType === "acompañante" ? (
                <button
                  onClick={() => navigate('/payment', { 
                    state: { 
                      userType, 
                      patientData,
                      selectedMeals,
                      total: calculateTotal(),
                      companion
                    } 
                  })}
                  className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center space-x-2"
                >
                  <span>💳</span>
                  <span>Proceder al Pago</span>
                </button>
              ) : (
                <button
                  onClick={() => navigate('/', { 
                    state: { 
                      success: true,
                      message: "¡Pedido confirmado! Tus comidas han sido registradas exitosamente."
                    } 
                  })}
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center space-x-2"
                >
                  <span>✅</span>
                  <span>Confirmar Pedido</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
