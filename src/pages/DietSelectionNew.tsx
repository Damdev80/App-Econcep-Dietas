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

export default function DietSelection() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const userType = location.state?.userType || "paciente";
  const patientData: Patient | null = location.state?.patientData || null;
  
  // Determinar la dieta automáticamente
  const assignedDiet = patientData ? patientData.dieta : "Libre";
  
  const [selectedMeals, setSelectedMeals] = useState<{
    desayuno: string[];
    almuerzo: string[];
    cena: string[];
  }>({
    desayuno: [],
    almuerzo: [],
    cena: []
  });
  
  const [currentStep, setCurrentStep] = useState<"meals" | "confirmation">("meals");

  const toggleMealSelection = (mealType: "desayuno" | "almuerzo" | "cena", item: string) => {
    setSelectedMeals(prev => ({
      ...prev,
      [mealType]: prev[mealType].includes(item)
        ? prev[mealType].filter(meal => meal !== item)
        : [...prev[mealType], item]
    }));
  };

  const handleConfirmDiet = () => {
    setCurrentStep("confirmation");
  };

  const getMealOptions = (mealType: "desayuno" | "almuerzo" | "cena") => {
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

  if (currentStep === "meals") {
    return (
      <div>
        <Header />
        <div className="min-h-screen bg-gray-100 py-8">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2">Arma tu menú</h1>
              <p className="text-gray-600">
                Dieta: <span className="font-semibold text-blue-600">{assignedDiet}</span>
                {userType === "acompañante" && " (Dieta libre)"}
              </p>
              {patientData && (
                <p className="text-gray-500 text-sm mt-2">
                  Paciente: {patientData.nombre} - Patología: {patientData.patologia}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {(["desayuno", "almuerzo", "cena"] as const).map((mealType) => (
                <div key={mealType} className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-semibold mb-4 capitalize text-center">
                    {mealType === "desayuno" ? "Desayuno" : 
                     mealType === "almuerzo" ? "Almuerzo" : "Cena"}
                  </h3>
                  
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {getMealOptions(mealType).map((item) => (
                      <label key={item} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedMeals[mealType].includes(item)}
                          onChange={() => toggleMealSelection(mealType, item)}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm">{item}</span>
                      </label>
                    ))}
                  </div>
                  
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-xs text-gray-500">
                      Seleccionados: {selectedMeals[mealType].length}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center space-x-4">
              <button
                onClick={() => navigate("/dashboard", { state: { userType, patientData } })}
                className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                Volver
              </button>
              <button
                onClick={handleConfirmDiet}
                disabled={selectedMeals.desayuno.length === 0 && selectedMeals.almuerzo.length === 0 && selectedMeals.cena.length === 0}
                className={`px-6 py-2 rounded-lg transition-colors ${
                  selectedMeals.desayuno.length > 0 || selectedMeals.almuerzo.length > 0 || selectedMeals.cena.length > 0
                    ? "bg-blue-600 hover:bg-blue-700 text-white"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                Confirmar Menú
              </button>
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
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <h1 className="text-2xl font-bold mb-4">¡Menú Confirmado!</h1>
            <p className="text-gray-600 mb-6">Tu selección de dieta ha sido guardada exitosamente.</p>
            
            <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left">
              <h3 className="font-semibold mb-4">Resumen de tu menú:</h3>
              <div className="space-y-4">
                {(["desayuno", "almuerzo", "cena"] as const).map((mealType) => (
                  selectedMeals[mealType].length > 0 && (
                    <div key={mealType}>
                      <h4 className="font-medium capitalize mb-2">
                        {mealType === "desayuno" ? "Desayuno:" : 
                         mealType === "almuerzo" ? "Almuerzo:" : "Cena:"}
                      </h4>
                      <ul className="list-disc list-inside text-sm text-gray-600 ml-4">
                        {selectedMeals[mealType].map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )
                ))}
              </div>
            </div>

            <div className="space-x-4">
              <button
                onClick={() => setCurrentStep("meals")}
                className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                Modificar
              </button>
              <button
                onClick={() => navigate("/dashboard", { state: { userType, patientData } })}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Finalizar
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
