function cambiarColor(id_elemento, color) {
    document.getElementById(id_elemento).style.color = color;

}
function agregarElemento(elementopadre, html) {
    document.getElementById(elementopadre).innerHTML = html;

}
function construirH1() {
    return '<h1 id="id_calculadora">Calculadora</h1>';
}

function eliminarElemento(id_elemento1) {
    document.getElementById(id_elemento1).remove();
}
function ocultarElemento(id_elemento1) {
    document.getElementById(id_elemento1).style.display = 'none';

}
function mostrarElemento(id_elemento1) {
    document.getElementById(id_elemento1).style.display = 'block';

}

function evaluarOperacion(tipo) {
    let num1 = parseFloat(document.getElementById('id_n1').value);
    let num2 = parseFloat(document.getElementById('id_n2').value);
    let resultado = 0;

    if (tipo === '+') {
        resultado = sumar(num1, num2)
    }
    if (tipo === '-') {
        resultado = restar(num1, num2)

    }
    if (tipo === '*') {
        resultado = multiplicar(num1, num2)

    }
    if (tipo === '/') {
        resultado = dividir(num1, num2)

    }
    document.getElementById('id_resultado').innerText = resultado;
}

function sumar(num1, num2) {
    return num1 + num2;
}

function restar(num1, num2) {
    return num1 - num2;
}

function multiplicar(num1, num2) {
    return num1 * num2;
}

function dividir(num1, num2) {
    return num1 / num2;
}

function fundamentosJS() {
    /*Tipos de variables*/
    var nombre = "Kevin"; //Antigua, ya es considerada obsoleta
    let apellido = "Hurtado"; //variables cambiantes
    let apellido2 = 27;
    apellido2 = "Tinoco";
    let arreglo = [1, 2, 3, 4, 5];
    let diasSemana = ['Lunes', 'Martes', 'Miercoles', '...'];

    const IVA = 12.8;
    console.log('Fundamentos de JS');
    console.log(nombre);
    console.log(IVA);
    console.log(arreglo);

    //Manejo de arreglos
    //definimos como constante los arreglos (const)
    const arreglosDiasSemana = ['Lunes', 'Martes', 'Miercoles'];
    arreglosDiasSemana.push('Jueves');
    console.log(arreglosDiasSemana);
    arreglosDiasSemana.unshift('Dias')
    console.log(arreglosDiasSemana);
    console.log(arreglosDiasSemana[0]);
    console.log('Manejo de nulos, undefined y vacio');
    arreglosDiasSemana.push(null);
    arreglosDiasSemana.push('');
    console.log(arreglosDiasSemana[5]);
    console.log(arreglosDiasSemana[6]);
    console.log(arreglosDiasSemana[7]);

    const numeroPares = [2, 4, 6, 8];
    const numeroImpares = [1, 3, 5, 7, 9];
    const numeroTotales = numeroImpares.concat(numeroPares);
    console.log(numeroTotales);

    //Sentencias de control
    //
    let edad = 19;
    if (edad >= 18) {
        console.log('Es mayor de edad')
    } else {
        console.log('Es menor de edad');
    }

    let dia = 'Lunes';
    switch (dia) {
        case 'Lunes':
            console.log('Es lunes');
            break;
        case 'Martes':
            console.log('Es Martes');
            break;
        default:
            console.log('No es ninguno de esos dias');
    }

    for (let i = 0; i <= 5; i++) {
        console.log(i);
    }

    const frutas = ['Manzana', 'Sandia', 'Papaya', 'Naranja'];
    for (let fruta of frutas) {
        console.log(fruta);

    }

    // Manejo de Objetos

    const profesor = {
        nombre: 'Kevin',
        apellido: 'Hurtado',
        edad: 27,
        ecuatoriano: true,
        genero: 'Masculino',
        ciudad: 'Quito'
    }
    console.log(profesor);
    console.log(profesor.nombre);
    profesor.apellido = 'Tinoco';
    console.log(profesor);

    if (profesor.ciudad === 'Quito') {
        console.log('Es Quiteño');
    }

    if (profesor.edad !== 36) {
        console.log('Es diferente de 36');
    } else {
        console.log('Es 36');
    }

    for (let clave in profesor) {
        console.log(clave);
        console.log(profesor[clave]);
    }

    const e1 = {
        nombre: 'Kevin',
        apellido: 'Hurtado',
        edad: 27,
        ecuatoriano: true,
        genero: 'Masculino',
        ciudad: 'Quito'
    }
    const e2 = {
        nombre: 'Andres',
        apellido: 'Hurtado',
        edad: 27,
        ecuatoriano: true,
        genero: 'Masculino',
        ciudad: 'Quito'
    }

    //Arreglo de objetos
    const arreglEstudiante = [e1, e2, {
        nombre: 'Sebastian',
        apellido: 'Hurtado',
        edad: 27,
        ecuatoriano: true,
        genero: 'Masculino',
        ciudad: 'Quito'
    }];
    console.log(arreglEstudiante[0]);
    console.log(arreglEstudiante[2]);

    //Desestructuracion
    //desestructuraciion de ARREGLOS
    const ar1 = [1, 2, 3, 4, 5, 6, 7];
    const [p1, p2, p3, p4, p5] = ar1;
    console.log(p1);
    console.log(p4);

    const [primero, , , , , , ultimo] = ar1;
    console.log(primero);
    console.log(ultimo);

    const [pos1, pos2] = [1, 2, 3, 4, 5, 6, 7];
    imprime(ar1);

    //desestructuracion a OBJETOS
    const estudiante3 = {
        nombre1: 'Andres',
        apellido: 'Hurtado',
        edad: 27,
        ecuatoriano: true,
        genero: 'Masculino',
        ciudad1: 'Loja'
    };

    const { nombre1, ciudad1 } = estudiante3;
    console.log(nombre1);
    console.log(ciudad1);

    const { nombre1: n, ciudad1: ciu } = {
        nombre1: 'Kevin',
        apellido: 'Hurtado',
        edad: 27,
        ecuatoriano: true,
        genero: 'Masculino',
        ciudad1: 'Quito'
    };
    console.log(n);
    console.log(ciu);

    const estudiante4 = {
        nombre1: 'Andres',
        apellido: 'Hurtado',
        edad: 27,
        ecuatoriano: true,
        genero: 'Masculino',
        ciudad1: 'Loja',
        dirreccion: {
            calle: "Av. America",
            barrio: "Gasca",
            numeracion: "123456"

        }
    };

    console.log(estudiante4.dirreccion);
    console.log(estudiante4.dirreccion.barrio);

    const { edad: ed, dirreccion } = estudiante4;
    console.log(ed);
    console.log(dirreccion);

    const { calle } = dirreccion;
    console.log(calle);

    const {dirreccion: {barrio, calle: c1, numeracion}}= estudiante4;
    console.log(barrio);
    console.log(c1);
    console.log(numeracion);

}

function imprime([a, b, c]) {
    console.log(a);
    console.log(b);
    console.log(c);
}