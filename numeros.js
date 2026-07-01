//Ejercicio 2: Operaciones Matemáticas
function sumar(a, b) {
    return a + b;
}

function restar(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}

function dividir(a, b) {
    if (b === 0) {
        return "Error: División por cero no permitida";
    }
    return a / b;
}

function realizarOperacion(num1, num2, operacionCallback) {
    console.log(`Calculando con los valores: ${num1} y ${num2}`);
    
    let resultado = operacionCallback(num1, num2);
    
    console.log("Resultado final: ", resultado);
}
realizarOperacion(12, 4, sumar);
realizarOperacion(15, 7, restar);
realizarOperacion(6, 8, multiplicar);
realizarOperacion(20, 5, dividir);