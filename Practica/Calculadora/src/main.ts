import promptSync from 'prompt-sync';
import { Calculadora } from './Calculadora';
const prompt = promptSync();


const calc = new Calculadora();

function pedirNumero(mensaje: string): number {
    let numero: number;
    do {
        const entrada = prompt(mensaje);
        // Si el usuario presiona Ctrl+C, prompt devuelve null. Salimos del programa.
        if (entrada === null) {
            console.log("Operación cancelada. Saliendo...");
            process.exit();
        }
        numero = parseInt(entrada, 10);
        if (isNaN(numero)) {
            console.log("Error: Por favor, ingrese un número válido.");
        }
    } while (isNaN(numero));
    return numero;
}

let opc: string | null;

do {
    console.log("\n--- Calculadora ---");
    console.log("1. Sumar");
    console.log("2. Restar");
    console.log("3. Multiplicar");
    console.log("4. Dividir");
    console.log("5. Salir");
    opc = prompt("Elige la operación que desees: ");

    if (opc !== '5' && opc !== null) {
        const num1 = pedirNumero("Ingrese el primer número: ");
        const num2 = pedirNumero("Ingrese el segundo número: ");
        let resultado: number;

        try {
            switch (opc) {
                case "1":
                    resultado = calc.sumar(num1, num2);
                    console.log(`Resultado: ${resultado}`);
                    break;
                case "2":
                    resultado = calc.restar(num1, num2);
                    console.log(`Resultado: ${resultado}`);
                    break;
                case "3":
                    resultado = calc.multiplicar(num1, num2);
                    console.log(`Resultado: ${resultado}`);
                    break;
                case "4":
                    resultado = calc.dividir(num1, num2);
                    console.log(`Resultado: ${resultado}`);
                    break;
                default:
                    if (opc !== '5') console.log("Opción no válida. Intente de nuevo.");
                    break;
            }
        } catch (error) {
            if (error instanceof Error) {
                console.log(`Error: ${error.message}`);
            }
        }
    }

} while (opc !== '5' && opc !== null);

console.log("¡Hasta luego!");