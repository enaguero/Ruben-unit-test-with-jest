// ⚠️ OPORTUNIDAD DE MEJORA: Importar TODAS las funciones al inicio
// Evita importaciones repetidas dentro de cada test
const { sum, fromEuroToDollar, fromDollarToYen, fromYenToPound } = require('./app.js');

// ✅ PATRÓN POSITIVO: Test básico correcto
test('adds 14 + 9 to equal 23', () => {
    let total = sum(14, 9);
    expect(total).toBe(23);
});

// 📝 MEJORA APLICADA: Removí importación redundante (ya está arriba)
// 🎯 SUGERENCIA: Usar arrow function para consistencia
test("3 euros to dollars to equal 3.21", () => {
    const dollars = fromEuroToDollar(3);
    const expected = 3.21;
    expect(dollars).toBe(expected);
});

// 📝 MEJORA APLICADA: Removí importación redundante
test("3.21 dollars to yen to equal 469.5", () => {
    const yen = fromDollarToYen(3.21);
    const expected = 469.5;
    expect(yen).toBe(expected);
});


// 📝 MEJORA APLICADA: Removí importación redundante
// 💡 SUGERENCIA AVANZADA: Considera usar describe() para agrupar tests:
// describe('Currency Conversions', () => { ... })
test("469.5 yens to pounds to equal 2.61", () => {
    const pound = fromYenToPound(469.5);
    const expected = 2.61;
    expect(pound).toBe(expected);
});
