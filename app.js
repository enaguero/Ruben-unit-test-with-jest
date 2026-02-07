// ⚠️ OPORTUNIDAD DE MEJORA: Espaciado inconsistente
// Sugerencia: Agregar espacios: const sum = (a, b) => { return a + b; };
const sum = (a, b) => {
    return a + b;
};

// ✅ PATRÓN POSITIVO: Función simple y clara para conversión
// Tasa: 1 EUR = 1.07 USD
const fromEuroToDollar = (euro) => {
    return euro * 1.07;
};

// 💡 SUGERENCIA: Lógica de conversión encadenada
// Actualmente: USD → EUR → JPY. Considera usar tasa directa: 1 USD = 149.03 JPY
const fromDollarToYen = (dollar) => {
    return (dollar / 1.07) * 156.5;
};

// 💡 SUGERENCIA: Lógica de conversión encadenada
// Actualmente: JPY → EUR → GBP. Considera usar tasa directa: 1 JPY = 0.0072 GBP
const fromYenToPound = (yen) => {
    return (yen / 156.5) * 0.87;
};


module.exports = {sum, fromEuroToDollar, fromDollarToYen, fromYenToPound}