// ***********************************
// **** Entrega Proyecto Módulo 4 ****
// ***********************************

// ****************************************************
// 1. Introducción al lenguaje JavaScript (Lección #1).


// 1.1 Mensaje simple en consola con interpolación.
let nombre1 = "Sofía";
console.log(`Hola ${nombre1}!`);

//1.2 Usar prompt() para recibir datos del usuario.
let nombre2 = prompt("Ingrese su nombre:");
console.log(`Hola ${nombre2}!`);

// 1.3 Mostrar mensajes personalizados con alert().
alert(`Hola ${nombre2}, este es un mensaje de alerta.`);

// ****************************************************
// 2. Variables, expresiones y sentencias condicionales (Lección #2).

let operacion;
while(operacion !== 'salir') {
    // 2.1 Definir valores usando let.
    // 2.2 Pedir al usuario que ingrese dos números y almacenarlos en variables.
    let num1 = parseFloat(prompt("Ingrese el primer número:"));
    let num2 = parseFloat(prompt("Ingrese el segundo número:"));
    // 2.3 Implementar operaciones matemáticas (suma, resta, multiplicación, división).
    operacion = prompt("Ingrese la operación +, -, *, / o 'salir' para terminar:");
    // 2.4 Usar estructuras condicionales (if, else, switch) para evaluar diferentes situaciones.
    if(operacion === '+') {
        console.log("La suma es: " + (num1 + num2));
    } else if(operacion === '-') {
        console.log("La resta es: " + (num1 - num2));
    } else if(operacion === '*') {
        console.log("La multiplicación es: " + (num1 * num2));
    } else if (operacion === '/') {
        console.log("La división es: " + (num1 / num2));
    }
}
console.log("Gracias por usar la calculadora!\n");

// ****************************************************
// 3. Arreglos y ciclos (Lección #3).

// 3.1 Crear un arreglo con una lista de elementos.
let arrNum = [1, 2, 3, 4, 5, 6, 7, 8];

// 3.2 Usar for y while para recorrer arreglos.
// For
console.log("Uso de for para recorrer arreglos.\n");
for(let i = 0; i < arrNum.length; i++) {
    console.log(`El elemento del índice ${i} es ${arrNum[i]}`);
}

// While
console.log("Uso de while para recorrer arreglos.\n");
let i = 0;
while(i < arrNum.length) {
    console.log(`El elemento del índice ${i} es ${arrNum[i]}`);
    i++;
}
// 3.3 Implementar una función que filtre elementos según una condición.
console.log("Función que filtra elementos pares.\n");
let arrPares = [];
console.log("Arreglo de números: ", arrNum);
for(let i = 0; i < arrNum.length; i++) {
    if(arrNum[i] % 2 === 0) {
        arrPares.push(arrNum[i]);
    } 
}
console.log("Arreglo de números pares: ", arrPares);

// ****************************************************
// 4. Funciones en JavaScript (Lección #4).

// 4.1 Crear funciones para cada operación matemática.
let sumar = function(a, b) {
    return console.log(`La suma de ${a} y ${b} es igual a: ${(a + b).toFixed(2)}`);
};
let restar = function(a, b) {
    return console.log(`La resta de ${a} y ${b} es igual a: ${(a - b).toFixed(2)}`);
};
let multiplicar = function(a, b) {
    return console.log(`La multiplicación de ${a} y ${b} es igual a: ${(a * b).toFixed(2)}`);
};
let dividir = function(a, b) {
    return console.log(`La división de ${a} y ${b} es igual a: ${(a / b).toFixed(2)}`);
};

// 4.2 Implementar una función que reciba parámetros y retorne un resultado.
function realizarOperacion() {
    let operacion;
    while(operacion !== 'salir') {
        let a = parseFloat(prompt("Ingrese el primer número:"));
        let b = parseFloat(prompt("Ingrese el segundo número:"));
        operacion = prompt("Ingrese la operación +, -, *, / o 'salir' para terminar:");
        if(operacion === '+') {
            sumar(a, b);
        } else if(operacion === '-') {
            restar(a, b);
        } else if(operacion === '*') {
            multiplicar(a, b);
        } else if (operacion === '/') {
            dividir(a, b);
        }
    }
    console.log("Gracias por usar la calculadora!");
}

// 4.3 Llamar funciones dentro de otras funciones para optimizar el código.
realizarOperacion();

// ****************************************************
// 5. Conceptos básicos de objetos en JavaScript (Lección #5).

// 5.1 Crear un objeto con propiedades y valores.
// 5.2 Implementar métodos dentro de un objeto.
const atleta = {
    nombre: "Marcelo",
    apellido: "Lopez",
    edad: 30,
    pais: "Brasil",
    presentar: function() {
        return `${this.nombre} ${this.apellido} es un triatleta de ${this.edad} años, representante de ${this.pais}.`;
    },
    nadar: function() {
        return `${this.nombre} ${this.apellido} esta nadando.`;
    },
    andarBici: function() {
        return `${this.nombre} ${this.apellido} esta andando en bicicleta.`;
    },
    correr: function() {
        return `${this.nombre} ${this.apellido} esta corriendo.`;
    }
};

console.log(atleta.presentar());
console.log(atleta.nadar());
console.log(atleta.andarBici());
console.log(atleta.correr());

// 5.3 Usar un arreglo de objetos y recorrerlo con map() o forEach().
let carrito = [
    {id: 1, nombre: "Manzana", precio: 500},
    {id: 2, nombre: "Pan", precio: 1200},
    {id: 3, nombre: "Leche", precio: 1300},
    {id: 4, nombre: "Bebida", precio: 2000},
];
carrito.forEach(producto => console.log(producto));