let num1 = 0;
let num2 = 0;
let operador = null;

function actualizarDisplay(text) {
    document.getElementById('display').innerText = text;
}

function mostrarDisplay(valor){
    const elemento = document.getElementById('display');
    if (elemento.innerText === '0') elemento.innerText = String(valor);
    else elemento.innerText = elemento.innerText + String(valor);
}

function agregarPunto(){
    const elemento = document.getElementById('display');
    if (!elemento.innerText.includes('.')) {
        if (elemento.innerText === '' || elemento.innerText === '0') elemento.innerText = '0.';
        else elemento.innerText += '.';
    }
}

function limpiar(){
    num1 = 0;
    num2 = 0;
    operador = null;
    actualizarDisplay('0');
}

function borrar(){
    const elemento = document.getElementById('display');
    elemento.innerText = elemento.innerText.slice(0, -1);
    if (elemento.innerText === '') elemento.innerText = '0';
}

function seleccionarOperacion(op){
    const elemento = document.getElementById('display');
    num1 = parseFloat(elemento.innerText) || 0;
    operador = op;
    elemento.innerText = '';
}


function suma(a, b) {
    return a + b;
}

function resta(a, b) {
    return a - b;
}

function multiplicacion(a, b) {
    return a * b;
}

function division(a, b) {
    if (b === 0) {
        actualizarDisplay('Error');
        return null;
    }
    return a / b;
}

function porcentaje(valor) {
    return valor / 100;
}


function ejecutarOperacion(num1, num2, operador) {
    let res;
    
    switch(operador) {
        case '+':
            res = suma(num1, num2);
            break;
        case '-':
            res = resta(num1, num2);
            break;
        case '*':
            res = multiplicacion(num1, num2);
            break;
        case '/':
            res = division(num1, num2);
            if (res === null) return null;
            break;
        default:
            return null;
    }
    
    
    if (Number.isFinite(res)) {
        res = parseFloat(res.toFixed(10));
    }
    
    return res;
}

function resultado(){
    const elemento = document.getElementById('display');
    num2 = parseFloat(elemento.innerText) || 0;

    if (!operador) return;

    let res = ejecutarOperacion(num1, num2, operador);
    
    if (res === null) {
        num1 = 0;
        num2 = 0;
        operador = null;
        return;
    }

    elemento.innerText = String(res);
    num1 = parseFloat(res) || 0;
    num2 = 0;
    operador = null;
}

function aplicarPorcentaje(){
    const elemento = document.getElementById('display');
    let val = parseFloat(elemento.innerText) || 0;
    val = porcentaje(val);
    elemento.innerText = parseFloat(val.toFixed(10)).toString();
}

