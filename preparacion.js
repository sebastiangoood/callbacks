//Sebastian Villegas Rodriguez 0000

//Ejercicio 1: Temporizador con Callback
function iniciarTemporizador(callback) {
    console.log("Iniciando temporizador");

    setTimeout(() => {
        callback();
    }, 3000);
}

iniciarTemporizador(() => {
    console.log("Fin temporizador.");
});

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


//Ejercicio 3: Preparación de una Receta (Secuencia Asíncrona)
function cortarIngredientes(ingredientes, callback){
    setTimeout(()=>{
        console.log("Cortando ingredientes: ", ingredientes);
        callback();
    },2000)
}
function cocinar(accion, callback){
    setTimeout(()=>{
        console.log("Cocinando ingredientes: ", accion);
        callback();
    },3000)
}

function servirPlato(plato){
    console.log("!listo¡ tu plato esta ready")
}

function prepararReceta(plato, callback){
    console.log("Preparando la receta: ", plato);
    cortarIngredientes("vegetales", ()=>{
        cocinar("saltear", ()=>{
            cortarIngredientes("Pollo", ()=>{
                cocinar("freir", ()=>{
                    cocinar("Mezclar todo", ()=>{
                        servirPlato(plato);
                        callback();
                    })
                })
            })
        })
    })
}
prepararReceta("Pollo al wok", ()=>{
    console.log("Receta completada")
})