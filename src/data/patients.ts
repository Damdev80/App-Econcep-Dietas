export interface Patient {
  cedula: string;
  nombre: string;
  patologia: string;
  dieta: string;
  habitacion: string;
  telefono?: string;
}

export const patients: Patient[] = [
  // Dieta Normal
  { cedula: "12345678", nombre: "María García", patologia: "Chequeo general", dieta: "Normal", habitacion: "101A", telefono: "300-123-4567" },
  { cedula: "23456789", nombre: "Carlos López", patologia: "Control rutinario", dieta: "Normal", habitacion: "102B", telefono: "301-234-5678" },
  { cedula: "87654321", nombre: "Ana Sofía Ruiz", patologia: "Consulta preventiva", dieta: "Normal", habitacion: "103A" },
  
  // Dieta Hipograsa
  { cedula: "34567890", nombre: "Ana Rodríguez", patologia: "Colesterol alto", dieta: "Hipograsa", habitacion: "201A", telefono: "302-345-6789" },
  { cedula: "45678901", nombre: "Luis Martínez", patologia: "Problemas vesiculares", dieta: "Hipograsa", habitacion: "202B" },
  { cedula: "98765432", nombre: "Roberto Jiménez", patologia: "Triglicéridos elevados", dieta: "Hipograsa", habitacion: "203A", telefono: "303-456-7890" },
  
  // Dieta Hiposódico
  { cedula: "56789012", nombre: "Carmen Jiménez", patologia: "Hipertensión", dieta: "Hiposódico", habitacion: "301A", telefono: "304-567-8901" },
  { cedula: "67890123", nombre: "Roberto Silva", patologia: "Insuficiencia cardíaca", dieta: "Hiposódico", habitacion: "302B" },
  { cedula: "11223344", nombre: "Patricia Moreno", patologia: "Hipertensión arterial", dieta: "Hiposódico", habitacion: "303A", telefono: "305-678-9012" },
  
  // Dieta Hipoglucídico
  { cedula: "78901234", nombre: "Patricia Morales", patologia: "Diabetes tipo 2", dieta: "Hipoglucídico", habitacion: "401A", telefono: "306-789-0123" },
  { cedula: "89012345", nombre: "Fernando Castro", patologia: "Prediabetes", dieta: "Hipoglucídico", habitacion: "402B" },
  { cedula: "22334455", nombre: "Miguel Ángel Torres", patologia: "Resistencia a la insulina", dieta: "Hipoglucídico", habitacion: "403A", telefono: "307-890-1234" },
  
  // Dieta Semiblanda
  { cedula: "90123456", nombre: "Sandra Herrera", patologia: "Gastritis", dieta: "Semiblanda", habitacion: "501A", telefono: "308-901-2345" },
  { cedula: "01234567", nombre: "Diego Vargas", patologia: "Úlcera péptica", dieta: "Semiblanda", habitacion: "502B" },
  { cedula: "33445566", nombre: "Elena Martínez", patologia: "Reflujo gastroesofágico", dieta: "Semiblanda", habitacion: "503A", telefono: "309-012-3456" },
  
  // Dieta Blanda
  { cedula: "11223344", nombre: "Elena Ruiz", patologia: "Post-cirugía abdominal", dieta: "Blanda", habitacion: "601A", telefono: "310-123-4567" },
  { cedula: "22334455", nombre: "Andrés Peña", patologia: "Colitis", dieta: "Blanda", habitacion: "602B" },
  { cedula: "44556677", nombre: "Sofía Delgado", patologia: "Síndrome de intestino irritable", dieta: "Blanda", habitacion: "603A", telefono: "311-234-5678" },
  
  // Dieta Renal
  { cedula: "33445566", nombre: "Gloria Mendoza", patologia: "Insuficiencia renal", dieta: "Renal", habitacion: "701A", telefono: "312-345-6789" },
  { cedula: "44556677", nombre: "Miguel Torres", patologia: "Enfermedad renal crónica", dieta: "Renal", habitacion: "702B" },
  { cedula: "55667788", nombre: "Carmen López", patologia: "Nefritis", dieta: "Renal", habitacion: "703A", telefono: "313-456-7890" },
  
  // Dieta Neutropénica
  { cedula: "55667788", nombre: "Lucía Ramírez", patologia: "Quimioterapia", dieta: "Neutropénica", habitacion: "801A", telefono: "314-567-8901" },
  { cedula: "66778899", nombre: "Javier Ortiz", patologia: "Leucemia", dieta: "Neutropénica", habitacion: "802B" },
  { cedula: "77889900", nombre: "Isabella García", patologia: "Tratamiento oncológico", dieta: "Neutropénica", habitacion: "803A", telefono: "315-678-9012" },
  
  // Dieta Papilla
  { cedula: "77889900", nombre: "Rosa Delgado", patologia: "Disfagia", dieta: "Papilla", habitacion: "901A", telefono: "316-789-0123" },
  { cedula: "88990011", nombre: "Arturo Sánchez", patologia: "Problemas de deglución", dieta: "Papilla", habitacion: "902B" },
  { cedula: "99001122", nombre: "María José Herrera", patologia: "Post-ACV", dieta: "Papilla", habitacion: "903A", telefono: "317-890-1234" },
  
  // Dieta Líquida
  { cedula: "99001122", nombre: "Teresa Aguilar", patologia: "Pre-cirugía", dieta: "Líquida clara/Completa", habitacion: "1001A", telefono: "318-901-2345" },
  { cedula: "00112233", nombre: "Raúl Vásquez", patologia: "Post-operatorio", dieta: "Líquida clara/Completa", habitacion: "1002B" },
  { cedula: "10203040", nombre: "Alejandra Castro", patologia: "Preparación quirúrgica", dieta: "Líquida clara/Completa", habitacion: "1003A", telefono: "319-012-3456" },
  
  // Pacientes adicionales para más variedad
  { cedula: "20304050", nombre: "Sebastián Morales", patologia: "Obesidad", dieta: "Hipograsa", habitacion: "204A", telefono: "320-123-4567" },
  { cedula: "30405060", nombre: "Valentina Rojas", patologia: "Diabetes gestacional", dieta: "Hipoglucídico", habitacion: "404A", telefono: "321-234-5678" },
  { cedula: "40506070", nombre: "Nicolás Vargas", patologia: "Hepatitis", dieta: "Blanda", habitacion: "604A", telefono: "322-345-6789" },
  { cedula: "50607080", nombre: "Camila Sánchez", patologia: "Transplante renal", dieta: "Renal", habitacion: "704A", telefono: "323-456-7890" },
  { cedula: "60708090", nombre: "Mateo González", patologia: "Inmunodeficiencia", dieta: "Neutropénica", habitacion: "804A", telefono: "324-567-8901" }
];

export const findPatientByCedula = (cedula: string): Patient | null => {
  return patients.find(patient => patient.cedula === cedula) || null;
};
