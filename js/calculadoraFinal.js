let num1=0;
let num2=0;

function mostrarDisplay(valor){
    let elemento = document.getElementById('display');
    elemento.innerText=elemento.innerText + valor;
}

function seleccionarOperacion(op){
    // guarda primer número y el operador, limpia display para el segundo número
    let elemento = document.getElementById('display');
    num1 = parseFloat(elemento.innerText) || 0;
    operador = op;
    elemento.innerText = '';
}

function sumar (num1, num2){
    return num1 + num2;
}

function restar (a, b){
    return a - b;
}

function resultado(){
    let elemento = document.getElementById('display');
    num2 = parseFloat(elemento.innerText) || 0;

    if (!operador) return;

    let res;
    if (operador === '+') res = sumar(num1, num2);
    else if (operador === '-') res = restar(num1, num2);
    else return; // otros operadores no implementados aquí

    elemento.innerText = res;
    num1 = res;
    num2 = 0;
    operador = null;
}


function multiplicar (){
    
}

function dividir (){
    
}

function restar (){
    
}

function porcentaje (){
    
}