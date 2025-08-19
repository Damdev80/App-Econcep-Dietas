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
