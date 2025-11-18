// Ejercicio Logica Programacion
const prompt = require("prompt-sync")();

const inputTexto = prompt("Ingrese la temperatura en grados Celsius (°C): ");
const celsius = parseFloat(inputTexto);

const kelvin = celsius + 273.15;
const fahrenheit = (celsius * 1.8) + 32;

console.log(`\n Resultados de Conversión \n`);
console.log(`Temperatura ingresada (°C): ${celsius}`);
console.log(`Grados Kelvin (K): ${kelvin}`);
console.log(`Grados Fahrenheit (°F): ${fahrenheit}`);
console.log(`\n-----------------------------------\n`);
