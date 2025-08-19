# 🏥 PACIENTES DE PRUEBA - Sistema de Dietas Hospitalarias

## 📋 **INSTRUCCIONES DE USO ACTUALIZADAS**
- Ingresa cualquiera de las cédulas de abajo para probar como **PACIENTE**
- Ingresa cualquier otra cédula para probar como **ACOMPAÑANTE** (dieta libre)
- **NUEVO**: Los pacientes deben responder si trajeron acompañante
- **NUEVO**: Solo puedes elegir **UNA opción por cada comida** (desayuno, almuerzo, cena)
- **NUEVO**: Armas el menú **paso a paso** - primero desayuno, luego almuerzo, finalmente cena
- **NUEVO**: Interfaz de login mejorada con validaciones
- **NUEVO**: Sistema de precios y pasarela de pago
- **IMPORTANTE**: Los **PACIENTES** no pagan (comidas incluidas en el copago hospitalario)
- **IMPORTANTE**: Los **ACOMPAÑANTES** sí pagan por sus comidas seleccionadas

---

## 👥 **PACIENTES REGISTRADOS**

### 🥗 **DIETA NORMAL**
- **12345678** - María García - Hab: 101A - Chequeo general
- **23456789** - Carlos López - Hab: 102B - Control rutinario  
- **87654321** - Ana Sofía Ruiz - Hab: 103A - Consulta preventiva

### 🍎 **DIETA HIPOGRASA** (Baja en grasas)
- **34567890** - Ana Rodríguez - Hab: 201A - Colesterol alto
- **45678901** - Luis Martínez - Hab: 202B - Problemas vesiculares
- **98765432** - Roberto Jiménez - Hab: 203A - Triglicéridos elevados
- **20304050** - Sebastián Morales - Hab: 204A - Obesidad

### 🧂 **DIETA HIPOSÓDICO** (Baja en sodio)
- **56789012** - Carmen Jiménez - Hab: 301A - Hipertensión
- **67890123** - Roberto Silva - Hab: 302B - Insuficiencia cardíaca
- **11223344** - Patricia Moreno - Hab: 303A - Hipertensión arterial

### 🍯 **DIETA HIPOGLUCÍDICO** (Baja en carbohidratos)
- **78901234** - Patricia Morales - Hab: 401A - Diabetes tipo 2
- **89012345** - Fernando Castro - Hab: 402B - Prediabetes
- **22334455** - Miguel Ángel Torres - Hab: 403A - Resistencia a la insulina
- **30405060** - Valentina Rojas - Hab: 404A - Diabetes gestacional

### 🥛 **DIETA SEMIBLANDA**
- **90123456** - Sandra Herrera - Hab: 501A - Gastritis
- **01234567** - Diego Vargas - Hab: 502B - Úlcera péptica
- **33445566** - Elena Martínez - Hab: 503A - Reflujo gastroesofágico

### 🍲 **DIETA BLANDA**
- **11223344** - Elena Ruiz - Hab: 601A - Post-cirugía abdominal
- **22334455** - Andrés Peña - Hab: 602B - Colitis
- **44556677** - Sofía Delgado - Hab: 603A - Síndrome intestino irritable
- **40506070** - Nicolás Vargas - Hab: 604A - Hepatitis

### 🫘 **DIETA RENAL**
- **33445566** - Gloria Mendoza - Hab: 701A - Insuficiencia renal
- **44556677** - Miguel Torres - Hab: 702B - Enfermedad renal crónica
- **55667788** - Carmen López - Hab: 703A - Nefritis
- **50607080** - Camila Sánchez - Hab: 704A - Transplante renal

### 🛡️ **DIETA NEUTROPÉNICA**
- **55667788** - Lucía Ramírez - Hab: 801A - Quimioterapia
- **66778899** - Javier Ortiz - Hab: 802B - Leucemia
- **77889900** - Isabella García - Hab: 803A - Tratamiento oncológico
- **60708090** - Mateo González - Hab: 804A - Inmunodeficiencia

### 🥄 **DIETA PAPILLA**
- **77889900** - Rosa Delgado - Hab: 901A - Disfagia
- **88990011** - Arturo Sánchez - Hab: 902B - Problemas de deglución
- **99001122** - María José Herrera - Hab: 903A - Post-ACV

### 🥤 **DIETA LÍQUIDA**
- **99001122** - Teresa Aguilar - Hab: 1001A - Pre-cirugía
- **00112233** - Raúl Vásquez - Hab: 1002B - Post-operatorio
- **10203040** - Alejandra Castro - Hab: 1003A - Preparación quirúrgica

---

## 🔧 **FUNCIONALIDADES IMPLEMENTADAS**

✅ **Login mejorado**: Interfaz atractiva con validaciones y loading states
✅ **Identificación automática**: El sistema detecta si eres paciente o acompañante
✅ **Pregunta sobre acompañante**: Los pacientes deben indicar si trajeron acompañante
✅ **Registro de acompañante**: Captura nombre y cédula del acompañante
✅ **Dieta automática**: Los pacientes tienen dieta asignada según su patología
✅ **Dieta libre**: Los acompañantes pueden elegir de todas las opciones
✅ **Selección paso a paso**: Arma el menú comida por comida (desayuno → almuerzo → cena)
✅ **Una selección por comida**: Solo puedes elegir un plato por cada tiempo de comida
✅ **Barra de progreso**: Muestra el avance en la selección del menú
✅ **Información completa**: Nombre, cédula, habitación, patología y teléfono
✅ **Sin iconos/stickers**: Interfaz limpia y profesional
✅ **Sistema de precios**: Precios ficticios asignados a cada comida
✅ **Pasarela de pago simulada**: Para acompañantes únicamente
✅ **Diferenciación de costos**: Pacientes gratis (copago) vs acompañantes pagan

---

## 🚀 **NUEVAS CARACTERÍSTICAS**

### **1. Login Mejorado**
- Diseño moderno con gradientes y sombras
- Validación de cédula en tiempo real (solo números, mínimo 7 dígitos)
- Loading state con spinner animado
- Mensajes de error claros con iconos
- Responsive design para diferentes pantallas

### **2. Gestión de Acompañantes**
- Pregunta obligatoria para pacientes sobre acompañantes
- Formulario para registrar datos del acompañante
- Validación de campos del acompañante
- Información del acompañante mostrada en selección de menú

### **3. Selección de Menú Paso a Paso**
- Una pantalla por cada comida (desayuno, almuerzo, cena)
- Barra de progreso visual (0% → 33% → 66% → 100%)
- Botones de navegación (Anterior/Siguiente)
- Confirmación visual de selecciones
- Resumen final con todas las selecciones

### **4. Sistema de Precios y Pagos**
- Precios ficticios asignados a cada comida (proteínas, acompañantes, bebidas, sopas)
- Precios formateados en pesos colombianos (COP)
- **Pacientes**: Comidas incluidas en el copago hospitalario (sin costo adicional)
- **Acompañantes**: Deben pagar por todas las comidas seleccionadas
- Pasarela de pago simulada con múltiples métodos:
  - 💳 Tarjeta de crédito/débito (formulario completo)
  - 💵 Efectivo (pago en recepción)
  - 🏦 Transferencia bancaria (datos proporcionados)
- Confirmación de pago con número de orden generado
- Recibo imprimible para acompañantes

---

## 🧪 **CÉDULAS DE PRUEBA RÁPIDA**
```
PACIENTES: 12345678, 34567890, 56789012, 78901234, 90123456
ACOMPAÑANTES: 99999999, 11111111, 22222222 (cualquier otra cédula)
```
