import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import type { Patient } from "../data/patients";

const dietPlans: Record<string, {
  desayuno: string[];
  almuerzo: string[];
  cena: string[];
}> = {
  "Normal": {
    desayuno: ["Huevo cocido", "Huevo pericos", "Huevo con jamón", "Tortilla de espinaca", "Omelette", "Queso", "Arepa asada", "Cabeza de gato", "Tostada", "Croissant", "Ñame", "Patacón", "Pancakes", "Puré de papa", "Chocolate", "Café", "Aromática", "Avena", "Jugo de naranja", "Jugo de maracuyá", "Jugo de zanahoria"],
    almuerzo: ["Pollo a la plancha", "Carne sudada", "Pescado frito", "Arroz", "Ensalada fresca", "Papas al vapor", "Jugo natural"],
    cena: ["Sándwich de jamón y queso", "Arepa con huevo", "Sopa ligera", "Jugo"]
  },
  "Hipograsa": {
    desayuno: ["Huevo cocido", "Tortilla de espinaca", "Omelette", "Tostada", "Ñame", "Puré de papa", "Arepa asada", "Cabeza de gato", "Café tinto", "Avena", "Jugos naturales"],
    almuerzo: ["Pechuga de pollo asada", "Pescado al horno", "Puré de papa", "Arroz integral", "Ensalada sin aderezo", "Jugo sin azúcar"],
    cena: ["Crema de verduras sin grasa", "Pollo desmechado", "Galletas de agua", "Aromática"]
  },
  "Hiposódico": {
    desayuno: ["Huevo cocido", "Huevo pericos", "Tortilla de espinaca", "Omelette", "Tostada", "Croissant", "Ñame", "Puré de papa", "Arepa asada", "Cabeza de gato", "Chocolate", "Café", "Aromática", "Jugos naturales"],
    almuerzo: ["Pechuga de pollo al vapor", "Carne magra sudada", "Pescado a la plancha", "Arroz blanco", "Verduras al vapor", "Aromática"],
    cena: ["Puré de papa con pollo", "Arepa de maíz", "Aromática"]
  },
  "Hipoglucídico": {
    desayuno: ["Huevo cocido", "Tortilla de espinaca", "Omelette", "Tostada integral", "Puré de papa", "Arepa asada", "Cabeza de gato", "Café con leche", "Avena", "Jugos"],
    almuerzo: ["Pollo grillado", "Carne magra", "Pescado blanco", "Ensalada grande", "Brócoli", "Aguacate", "Agua", "Jugo sin azúcar"],
    cena: ["Ensalada de atún", "Huevo duro", "Aguacate", "Agua"]
  },
  "Semiblanda": {
    desayuno: ["Huevo cocido", "Huevo pericos", "Queso", "Puré de ñame", "Puré de papa", "Puré de ahuyama", "Chocolate", "Café", "Avena", "Jugos"],
    almuerzo: ["Pollo desmechado", "Pescado al vapor", "Puré de papa", "Puré de ahuyama", "Jugo natural colado"],
    cena: ["Puré de plátano", "Pollo desmechado", "Yogurt natural"]
  },
  "Blanda": {
    desayuno: ["Huevo cocido", "Huevo pericos", "Huevo con jamón", "Tortilla de espinaca", "Omelette", "Queso", "Ñame", "Pancakes", "Arepa asada", "Cabeza de gato", "Bebidas varias"],
    almuerzo: ["Carne molida guisada", "Pollo sudado", "Tortilla de verduras", "Arroz suave", "Arepa", "Ensalada suave", "Jugo de frutas"],
    cena: ["Tortilla de huevo", "Arroz con pollo suave", "Jugo colado"]
  },
  "Renal": {
    desayuno: ["Huevo cocido", "Huevo pericos", "Omelette", "Ñame", "Puré de papa", "Arepa asada", "Cabeza de gato", "Avena", "Aromática", "Jugos"],
    almuerzo: ["Pechuga de pollo sin sal", "Pescado blanco", "Puré de zanahoria", "Arroz blanco en poca cantidad", "Aromática"],
    cena: ["Pollo desmenuzado", "Arroz blanco pequeño", "Crema de zanahoria"]
  },
  "Neutropénica": {
    desayuno: ["Huevo cocido", "Huevo pericos", "Omelette", "Tostada", "Croissant", "Ñame", "Puré de papa", "Arepa asada", "Cabeza de gato", "Avena en agua", "Aromática", "Jugos"],
    almuerzo: ["Pollo cocido", "Pescado al horno", "Carne blanca suave", "Arroz blanco", "Verduras cocidas", "Ensalada bien lavada", "Jugo hervido"],
    cena: ["Sopa de pollo licuada", "Puré de zanahoria", "Avena en agua"]
  },
  "Papilla": {
    desayuno: ["Avena", "Arroz", "Maíz blanco"],
    almuerzo: ["Puré de pollo", "Puré de zanahoria", "Puré de arroz", "Agua", "Aromática"],
    cena: ["Papilla de arroz", "Puré de papa suave", "Compota de manzana"]
  },
  "Líquida clara/Completa": {
    desayuno: ["Avena", "Arroz", "Maíz blanco", "Aromática"],
    almuerzo: ["Caldo colado de pollo", "Crema de verduras licuada", "Avena líquida", "Aromática"],
    cena: ["Gelatina", "Caldo colado", "Avena líquida"]
  }
};

type MealTime = "desayuno" | "almuerzo" | "cena";

export default function DietSelection() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const userType = location.state?.userType || "paciente";
  const patientData: Patient | null = location.state?.patientData || null;
  const companion = location.state?.companion || null;
  
  // Determinar la dieta automáticamente
  const assignedDiet = patientData ? patientData.dieta : "Libre";
  
  const [currentMeal, setCurrentMeal] = useState<MealTime>("desayuno");
  const [selectedMeals, setSelectedMeals] = useState<{
    desayuno: string;
    almuerzo: string;
    cena: string;
  }>({
    desayuno: "",
    almuerzo: "",
    cena: ""
  });
  
  const [currentStep, setCurrentStep] = useState<"meal-selection" | "confirmation">("meal-selection");

  const handleMealSelection = (item: string) => {
    setSelectedMeals(prev => ({
      ...prev,
      [currentMeal]: item
    }));
  };

  const handleNextMeal = () => {
    if (currentMeal === "desayuno") {
      setCurrentMeal("almuerzo");
    } else if (currentMeal === "almuerzo") {
      setCurrentMeal("cena");
    } else {
      setCurrentStep("confirmation");
    }
  };

  const handlePreviousMeal = () => {
    if (currentMeal === "almuerzo") {
      setCurrentMeal("desayuno");
    } else if (currentMeal === "cena") {
      setCurrentMeal("almuerzo");
    }
  };

  const getMealOptions = (mealType: MealTime) => {
    if (userType === "acompañante") {
      // Acompañante puede elegir de todas las dietas
      const allOptions = new Set<string>();
      Object.values(dietPlans).forEach(plan => {
        plan[mealType].forEach(item => allOptions.add(item));
      });
      return Array.from(allOptions);
    } else {
      // Paciente solo puede elegir de su dieta específica
      return dietPlans[assignedDiet]?.[mealType] || [];
    }
  };

  const getMealTitle = (meal: MealTime) => {
    switch (meal) {
      case "desayuno": return "🍳 Desayuno";
      case "almuerzo": return "🍲 Almuerzo";
      case "cena": return "🌙 Cena";
    }
  };

  const getMealProgress = () => {
    const meals: MealTime[] = ["desayuno", "almuerzo", "cena"];
    const currentIndex = meals.indexOf(currentMeal);
    return ((currentIndex + 1) / meals.length) * 100;
  };

  if (currentStep === "meal-selection") {
    return (
      <div>
        <Header />
        <div className="min-h-screen bg-gray-100 py-8">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2">Selección de Menú</h1>
              <p className="text-gray-600">
                Dieta: <span className="font-semibold text-blue-600">{assignedDiet}</span>
                {userType === "acompañante" && " (Dieta libre)"}
              </p>
              {patientData && (
                <div className="text-gray-500 text-sm mt-2">
                  <p>Paciente: {patientData.nombre} - Habitación: {patientData.habitacion}</p>
                  {companion && (
                    <p>Acompañante: {companion.name} - Cédula: {companion.cedula}</p>
                  )}
                </div>
              )}
            </div>

            {/* Barra de progreso */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Progreso</span>
                <span className="text-sm text-gray-500">{Math.round(getMealProgress())}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${getMealProgress()}%` }}
                ></div>
              </div>
              <div className="flex justify-between mt-2">
                <span className={`text-xs ${currentMeal === "desayuno" ? "text-blue-600 font-semibold" : "text-gray-400"}`}>
                  Desayuno
                </span>
                <span className={`text-xs ${currentMeal === "almuerzo" ? "text-blue-600 font-semibold" : "text-gray-400"}`}>
                  Almuerzo
                </span>
                <span className={`text-xs ${currentMeal === "cena" ? "text-blue-600 font-semibold" : "text-gray-400"}`}>
                  Cena
                </span>
              </div>
            </div>

            {/* Selección de comida actual */}
            <div className="bg-white rounded-lg shadow-md p-8 mb-8">
              <h2 className="text-2xl font-semibold mb-6 text-center">
                {getMealTitle(currentMeal)}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
                {getMealOptions(currentMeal).map((item) => (
                  <label key={item} className="flex items-center space-x-3 cursor-pointer p-3 border-2 border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                    <input
                      type="radio"
                      name={currentMeal}
                      checked={selectedMeals[currentMeal] === item}
                      onChange={() => handleMealSelection(item)}
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium">{item}</span>
                  </label>
                ))}
              </div>
              
              {selectedMeals[currentMeal] && (
                <div className="bg-green-50 p-4 rounded-lg mb-6">
                  <p className="text-green-800 font-medium">
                    ✓ Seleccionado: {selectedMeals[currentMeal]}
                  </p>
                </div>
              )}
            </div>

            {/* Botones de navegación */}
            <div className="flex justify-between">
              <div>
                {currentMeal !== "desayuno" && (
                  <button
                    onClick={handlePreviousMeal}
                    className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    ← Anterior
                  </button>
                )}
              </div>
              
              <div className="space-x-4">
                <button
                  onClick={() => navigate("/dashboard", { state: { userType, patientData, companion } })}
                  className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Cancelar
                </button>
                
                <button
                  onClick={handleNextMeal}
                  disabled={!selectedMeals[currentMeal]}
                  className={`px-6 py-2 rounded-lg transition-colors ${
                    selectedMeals[currentMeal]
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  {currentMeal === "cena" ? "Finalizar →" : "Siguiente →"}
                </button>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Página de confirmación
  return (
    <div>
      <Header />
      <div className="min-h-screen bg-gray-100 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="text-green-600 mb-6">
              <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            
            <h1 className="text-3xl font-bold mb-4 text-gray-800">¡Menú Completado!</h1>
            <p className="text-gray-600 mb-8">Tu selección de menú ha sido guardada exitosamente.</p>
            
            <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left max-w-md mx-auto">
              <h3 className="font-semibold mb-4 text-center text-gray-800">Resumen de tu menú:</h3>
              <div className="space-y-3">
                {(["desayuno", "almuerzo", "cena"] as const).map((mealType) => (
                  selectedMeals[mealType] && (
                    <div key={mealType} className="flex justify-between items-center p-2 bg-white rounded border-l-4 border-blue-500">
                      <span className="font-medium capitalize text-gray-700">
                        {mealType === "desayuno" ? "🍳 Desayuno:" : 
                         mealType === "almuerzo" ? "🍲 Almuerzo:" : "🌙 Cena:"}
                      </span>
                      <span className="text-sm text-gray-600">
                        {selectedMeals[mealType]}
                      </span>
                    </div>
                  )
                ))}
              </div>
            </div>

            <div className="space-x-4">
              <button
                onClick={() => setCurrentStep("meal-selection")}
                className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                Modificar
              </button>
              <button
                onClick={() => navigate("/")}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Finalizar y Salir
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
