
const { calcularTotal } = require("../src/calculadora");

describe("Pruebas de la calculadora", () => {

    // Verificar que el cálculo sea correcto.
    test("Debe calcular correctamente el total", () => {
        expect(calcularTotal(10000, 3)).toBe(30000);
    });

    // Verificar el comportamiento cuando la cantidad es cero.
    test("Debe devolver cero cuando la cantidad es cero", () => {
        expect(calcularTotal(10000, 0)).toBe(0);
    });

    // Verificar que no se permitan valores negativos.
    test("Debe rechazar valores negativos", () => {
        expect(() => calcularTotal(-10000, 2))
            .toThrow("El precio y la cantidad deben ser valores positivos.");
    });

});
