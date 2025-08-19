// Estructura de comidas por categorías
export interface MealStructure {
  proteina: string[];
  acompañante: string[];
  bebida: string[];
  sopa?: string[]; // Solo para almuerzo
}

export interface DietPlan {
  desayuno: MealStructure;
  almuerzo: MealStructure & { sopa: string[] };
  cena: MealStructure;
}

// Estructura de precios por categoría de comida
export const foodPrices: Record<string, number> = {
  // Proteínas - Desayuno
  "Huevo cocido": 3500,
  "Huevo pericos": 4000,
  "Huevo con jamón": 5500,
  "Tortilla de espinaca": 4500,
  "Omelette": 4200,
  "Omelette sin aceite": 4200,
  "Omelette sin sal": 4200,
  "Queso": 3000,
  "Queso suave": 3200,
  "Queso descremado": 3400,
  "Queso sin sal": 3400,
  "Papilla de huevo": 3800,
  "Suplemento proteico líquido": 8500,

  // Proteínas - Almuerzo/Cena
  "Pollo a la plancha": 12000,
  "Carne sudada": 14000,
  "Pescado frito": 13500,
  "Pechuga de pollo asada": 12500,
  "Pescado al horno": 14000,
  "Pollo desmechado": 11000,
  "Pechuga de pollo sin sal": 12500,
  "Carne magra sin sal": 15000,
  "Pescado sin sal": 13500,
  "Pollo grillado": 12200,
  "Carne magra": 14500,
  "Pescado blanco": 13800,
  "Atún": 9500,
  "Huevo duro": 3500,
  "Pescado al vapor": 13200,
  "Carne molida guisada": 10500,
  "Pollo sudado": 11500,
  "Tortilla de huevo": 4000,
  "Pollo suave": 11200,
  "Pollo desmenuzado": 11000,
  "Pollo cocido": 11800,
  "Carne blanca suave": 13000,
  "Puré de pollo": 9500,
  "Papilla de pollo": 8800,
  "Caldo de pollo colado": 6500,
  "Gelatina proteica": 4500,
  "Jamón": 6500,

  // Acompañantes
  "Arepa asada": 2500,
  "Arepa sin sal": 2500,
  "Arepa integral": 2800,
  "Arepa": 2300,
  "Tostada": 2000,
  "Tostada sin sal": 2000,
  "Tostada integral": 2300,
  "Croissant": 3500,
  "Ñame": 2800,
  "Patacón": 3200,
  "Pancakes": 4500,
  "Puré de papa": 3000,
  "Puré de papa pequeño": 2500,
  "Puré de papa suave": 3000,
  "Cabeza de gato": 2200,
  "Arroz": 2800,
  "Arroz integral": 3000,
  "Arroz blanco": 2800,
  "Arroz blanco limitado": 2800,
  "Arroz blanco pequeño": 2300,
  "Arroz suave": 2800,
  "Ensalada fresca": 3500,
  "Ensalada sin aderezo": 3200,
  "Ensalada sin sal": 3200,
  "Ensalada grande": 4500,
  "Ensalada suave": 3200,
  "Ensalada bien lavada": 3500,
  "Ensalada": 3200,
  "Papas al vapor": 2800,
  "Galletas de agua": 1800,
  "Galletas": 2000,
  "Sándwich": 4500,
  "Verduras al vapor": 3200,
  "Brócoli": 2800,
  "Aguacate": 3500,
  "Verduras verdes": 3000,
  "Verduras": 2800,
  "Puré de ñame": 3000,
  "Puré de ahuyama": 2800,
  "Puré de plátano": 3200,
  "Pan suave": 2200,
  "Pan": 2000,
  "Puré de zanahoria": 2800,
  "Verduras cocidas": 2800,
  "Papilla de arroz": 2800,
  "Papilla de maíz": 2500,
  "Avena líquida": 2800,
  "Maíz líquido": 2800,
  "Crema de verduras licuada": 3500,
  "Caldo colado": 2500,

  // Bebidas
  "Chocolate": 3000,
  "Café": 2500,
  "Café tinto": 2200,
  "Café con leche descremada": 3200,
  "Aromática": 2000,
  "Aromática sin azúcar": 2000,
  "Aromática suave": 2000,
  "Avena": 2800,
  "Avena sin azúcar": 2800,
  "Avena en agua": 2500,
  "Jugo de naranja": 3500,
  "Jugo de maracuyá": 3800,
  "Jugo de zanahoria": 3200,
  "Jugo natural": 3500,
  "Jugos naturales": 3500,
  "Jugos naturales sin azúcar": 3200,
  "Jugo sin azúcar": 3200,
  "Jugo": 3500,
  "Jugos": 3500,
  "Jugos colados": 3800,
  "Jugos limitados": 3200,
  "Jugos pasteurizados": 4000,
  "Jugo hervido": 3800,
  "Jugo natural colado": 3800,
  "Jugo colado": 3800,
  "Jugo de frutas": 3500,
  "Jugos claros": 3200,
  "Agua": 1500,
  "Agua hervida": 1800,
  "Agua limitada": 1500,
  "Agua controlada": 1500,
  "Yogurt natural": 3500,
  "Leche": 2800,
  "Bebidas varias": 3000,
  "Compota líquida": 3200,

  // Sopas
  "Sopa de verduras": 4500,
  "Consomé de pollo": 4000,
  "Crema de tomate": 4200,
  "Sopa de fideos": 3800,
  "Consomé desgrasado": 4000,
  "Caldo de pollo sin grasa": 3800,
  "Consomé sin sal": 4000,
  "Sopa de verduras sin sal": 4200,
  "Caldo de pollo sin sal": 3800,
  "Consomé": 4000,
  "Sopa de verduras sin papa": 4200,
  "Caldo de pollo": 3800,
  "Crema de verduras": 4500,
  "Sopa licuada": 4200,
  "Consomé colado": 4200,
  "Sopa bien cocida": 4200,
  "Consomé esterilizado": 4500,
  "Caldo hervido": 4000,
  "Caldo espeso": 4200,
  "Crema licuada": 4500,
  "Caldo transparente": 3500,
  "Consomé controlado": 4200,
  "Caldo bajo en potasio": 4000,
  "Crema suave": 4200,
  "Consomé claro": 3800
};

export const dietPlansStructured: Record<string, DietPlan> = {
  "Normal": {
    desayuno: {
      proteina: ["Huevo cocido", "Huevo pericos", "Huevo con jamón", "Tortilla de espinaca", "Omelette", "Queso"],
      acompañante: ["Arepa asada", "Tostada", "Croissant", "Ñame", "Patacón", "Pancakes", "Puré de papa", "Cabeza de gato"],
      bebida: ["Chocolate", "Café", "Aromática", "Avena", "Jugo de naranja", "Jugo de maracuyá", "Jugo de zanahoria"]
    },
    almuerzo: {
      proteina: ["Pollo a la plancha", "Carne sudada", "Pescado frito"],
      acompañante: ["Arroz", "Ensalada fresca", "Papas al vapor"],
      bebida: ["Jugo natural", "Agua", "Aromática"],
      sopa: ["Sopa de verduras", "Consomé de pollo", "Crema de tomate", "Sopa de fideos"]
    },
    cena: {
      proteina: ["Jamón", "Queso", "Huevo"],
      acompañante: ["Sándwich", "Arepa", "Tostada", "Galletas"],
      bebida: ["Jugo", "Aromática", "Agua", "Leche"]
    }
  },
  "Hipograsa": {
    desayuno: {
      proteina: ["Huevo cocido", "Tortilla de espinaca", "Omelette sin aceite"],
      acompañante: ["Tostada", "Ñame", "Puré de papa", "Arepa asada", "Cabeza de gato"],
      bebida: ["Café tinto", "Avena", "Jugos naturales sin azúcar"]
    },
    almuerzo: {
      proteina: ["Pechuga de pollo asada", "Pescado al horno", "Pollo a la plancha"],
      acompañante: ["Puré de papa", "Arroz integral", "Ensalada sin aderezo"],
      bebida: ["Jugo sin azúcar", "Agua", "Aromática"],
      sopa: ["Consomé desgrasado", "Sopa de verduras", "Caldo de pollo sin grasa"]
    },
    cena: {
      proteina: ["Pollo desmechado", "Queso descremado"],
      acompañante: ["Galletas de agua", "Tostada integral"],
      bebida: ["Aromática", "Agua", "Jugo sin azúcar"]
    }
  },
  "Hiposódico": {
    desayuno: {
      proteina: ["Huevo cocido", "Huevo pericos sin sal", "Tortilla de espinaca", "Omelette sin sal"],
      acompañante: ["Tostada sin sal", "Croissant", "Ñame", "Puré de papa", "Arepa sin sal"],
      bebida: ["Chocolate", "Café", "Aromática", "Jugos naturales"]
    },
    almuerzo: {
      proteina: ["Pechuga de pollo sin sal", "Carne magra sin sal", "Pescado sin sal"],
      acompañante: ["Arroz blanco", "Verduras al vapor", "Ensalada sin sal"],
      bebida: ["Aromática", "Jugo natural", "Agua"],
      sopa: ["Consomé sin sal", "Sopa de verduras sin sal", "Caldo de pollo sin sal"]
    },
    cena: {
      proteina: ["Pollo sin sal", "Queso sin sal"],
      acompañante: ["Puré de papa", "Arepa sin sal"],
      bebida: ["Aromática", "Agua", "Jugo natural"]
    }
  },
  "Hipoglucídico": {
    desayuno: {
      proteina: ["Huevo cocido", "Tortilla de espinaca", "Omelette"],
      acompañante: ["Tostada integral", "Puré de papa pequeño", "Arepa integral"],
      bebida: ["Café con leche descremada", "Avena sin azúcar", "Jugos sin azúcar"]
    },
    almuerzo: {
      proteina: ["Pollo grillado", "Carne magra", "Pescado blanco"],
      acompañante: ["Ensalada grande", "Brócoli", "Aguacate", "Verduras verdes"],
      bebida: ["Agua", "Jugo sin azúcar", "Aromática sin azúcar"],
      sopa: ["Consomé", "Sopa de verduras sin papa", "Caldo de pollo"]
    },
    cena: {
      proteina: ["Atún", "Huevo duro", "Pollo"],
      acompañante: ["Ensalada", "Aguacate", "Verduras"],
      bebida: ["Agua", "Aromática sin azúcar"]
    }
  },
  "Semiblanda": {
    desayuno: {
      proteina: ["Huevo cocido", "Huevo pericos", "Queso suave"],
      acompañante: ["Puré de ñame", "Puré de papa", "Puré de ahuyama"],
      bebida: ["Chocolate", "Café", "Avena", "Jugos colados"]
    },
    almuerzo: {
      proteina: ["Pollo desmechado", "Pescado al vapor"],
      acompañante: ["Puré de papa", "Puré de ahuyama", "Arroz suave"],
      bebida: ["Jugo natural colado", "Aromática", "Agua"],
      sopa: ["Crema de verduras", "Sopa licuada", "Consomé colado"]
    },
    cena: {
      proteina: ["Pollo desmechado", "Queso suave"],
      acompañante: ["Puré de plátano", "Puré de papa"],
      bebida: ["Yogurt natural", "Aromática", "Jugo colado"]
    }
  },
  "Blanda": {
    desayuno: {
      proteina: ["Huevo cocido", "Huevo pericos", "Huevo con jamón", "Omelette", "Queso"],
      acompañante: ["Ñame", "Pancakes", "Arepa asada", "Cabeza de gato", "Pan suave"],
      bebida: ["Bebidas varias", "Chocolate", "Café", "Jugos"]
    },
    almuerzo: {
      proteina: ["Carne molida guisada", "Pollo sudado"],
      acompañante: ["Arroz suave", "Arepa", "Ensalada suave", "Verduras cocidas"],
      bebida: ["Jugo de frutas", "Aromática", "Agua"],
      sopa: ["Sopa de verduras", "Crema suave", "Consomé"]
    },
    cena: {
      proteina: ["Tortilla de huevo", "Pollo suave"],
      acompañante: ["Arroz suave", "Pan", "Arepa"],
      bebida: ["Jugo colado", "Aromática", "Leche"]
    }
  },
  "Renal": {
    desayuno: {
      proteina: ["Huevo cocido", "Huevo pericos", "Omelette"],
      acompañante: ["Ñame", "Puré de papa", "Arepa", "Cabeza de gato"],
      bebida: ["Avena", "Aromática", "Jugos limitados"]
    },
    almuerzo: {
      proteina: ["Pechuga de pollo sin sal", "Pescado blanco"],
      acompañante: ["Puré de zanahoria", "Arroz blanco limitado"],
      bebida: ["Aromática", "Agua limitada"],
      sopa: ["Consomé controlado", "Caldo bajo en potasio"]
    },
    cena: {
      proteina: ["Pollo desmenuzado"],
      acompañante: ["Arroz blanco pequeño", "Puré de zanahoria"],
      bebida: ["Aromática", "Agua controlada"]
    }
  },
  "Neutropénica": {
    desayuno: {
      proteina: ["Huevo cocido", "Huevo pericos", "Omelette"],
      acompañante: ["Tostada", "Croissant", "Ñame", "Puré de papa", "Arepa asada"],
      bebida: ["Avena en agua", "Aromática", "Jugos pasteurizados"]
    },
    almuerzo: {
      proteina: ["Pollo cocido", "Pescado al horno", "Carne blanca suave"],
      acompañante: ["Arroz blanco", "Verduras cocidas", "Ensalada bien lavada"],
      bebida: ["Jugo hervido", "Aromática", "Agua hervida"],
      sopa: ["Sopa bien cocida", "Consomé esterilizado", "Caldo hervido"]
    },
    cena: {
      proteina: ["Pollo cocido", "Huevo"],
      acompañante: ["Puré de zanahoria", "Arroz"],
      bebida: ["Avena en agua", "Aromática", "Agua hervida"]
    }
  },
  "Papilla": {
    desayuno: {
      proteina: ["Papilla de huevo"],
      acompañante: ["Avena", "Papilla de arroz", "Papilla de maíz"],
      bebida: ["Agua", "Aromática suave"]
    },
    almuerzo: {
      proteina: ["Puré de pollo"],
      acompañante: ["Puré de zanahoria", "Puré de arroz"],
      bebida: ["Agua", "Aromática"],
      sopa: ["Caldo espeso", "Crema licuada"]
    },
    cena: {
      proteina: ["Papilla de pollo"],
      acompañante: ["Puré de papa suave", "Papilla de arroz"],
      bebida: ["Compota líquida", "Agua"]
    }
  },
  "Líquida clara/Completa": {
    desayuno: {
      proteina: ["Suplemento proteico líquido"],
      acompañante: ["Avena líquida", "Maíz líquido"],
      bebida: ["Aromática", "Jugos claros"]
    },
    almuerzo: {
      proteina: ["Caldo de pollo colado"],
      acompañante: ["Crema de verduras licuada", "Avena líquida"],
      bebida: ["Aromática", "Jugos claros"],
      sopa: ["Consomé claro", "Caldo transparente"]
    },
    cena: {
      proteina: ["Gelatina proteica"],
      acompañante: ["Caldo colado", "Avena líquida"],
      bebida: ["Aromática", "Jugos claros"]
    }
  }
};
