// Buscamos en el HTML el elemento que tiene el id "pantalla"
// y lo guardamos en la variable llamada pantalla
//Aqui ando creando mi calculaora empezando por  la pantalla. Quiero controlar la pantalla donde se muestran los números.
let pantalla = document.querySelector("#pantalla");

/////////////Quiero controlar todos los botones de la calculadora.//////////
// Buscamos TODOS los botones del HTML y los guardamos en una lista
let botones = document.querySelectorAll("button");

/////////////////////////MIS VARIABLES////////////////////////

// Variable donde vamos guardando el número que el usuario escribe
let numeroActual = "";

// Variable donde guardamos el número anterior (antes de la operación)
let numeroAnterior = "";

// Variable donde guardamos la operación (+ o -)
let operacion = "";


// Creamos una función que sirve para mostrar un valor en la pantalla
///////////////////// Muéstrame este número en la pantalla. ////////////
function actualizarPantalla(valor) {

    // Cambiamos el texto que se ve en la pantalla
    pantalla.textContent = valor;
}

///////////////////////CIENCIA DETRAS DEL CODIGO//////////////////////

// Recorremos todos los botones uno por uno
//////////////////Voy a revisar botón por botón. ///////////////
for (let i = 0; i < botones.length; i++) {

    // A cada botón le decimos:
    // "cuando te hagan click, ejecuta esta función"
    botones[i].addEventListener("click", function () {

        // Guardamos el texto del botón que se presionó
        // (por ejemplo: "1", "2", "+", "=")
        let valor = botones[i].textContent;


        // Si el valor es un número
        if (!isNaN(valor)) {

            // Agregamos el número al número actual
            numeroActual += valor;

            // Mostramos el número actual en la pantalla
            actualizarPantalla(numeroActual);
        }

        // Si el valor es + o -
        else if (valor === "+" || valor === "-") {

            // Guardamos el número actual como número anterior
            numeroAnterior = numeroActual;

            // Limpiamos el número actual
            numeroActual = "";

            // Guardamos la operación seleccionada
            operacion = valor;
        }

        // Si el valor es =
        else if (valor === "=") {

            // Variable para guardar el resultado
            let resultado;

            // Si la operación es suma
            if (operacion === "+") {
                resultado = Number(numeroAnterior) + Number(numeroActual);
            }

            // Si la operación es resta
            else if (operacion === "-") {
                resultado = Number(numeroAnterior) - Number(numeroActual);
            }

            // Mostramos el resultado en la pantalla
            actualizarPantalla(resultado);

            // El resultado pasa a ser el número actual
            numeroActual = resultado;
        }

        // Si el valor es C (clear)
        else if (valor === "C") {

            // Reiniciamos todo
            numeroActual = "";
            numeroAnterior = "";
            operacion = "";

            // Mostramos 0 en la pantalla
            actualizarPantalla("0");
        }
    });
}
