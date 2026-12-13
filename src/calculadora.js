function calcularTotal(precio, cantidad) {
    if (precio < 0 || cantidad < 0) {
        throw new Error("El precio y la cantidad deben ser valores positivos.");
    }

    return precio * cantidad;
}

module.exports = { calcularTotal };