
//-----SECCION 1: INPUTS------

//OBTENIENDO LOS DATOS DE LOS INPUTS

const ancho = document.getElementById("input_b");

const alto = document.getElementById("input_h");

const momento = document.getElementById("input_M");

const resistencia_hormigon = document.getElementById("input_fc");

const fluenia_acero = document.getElementById("input_fy");

// const seccion_acero = document.getElementById("input_As");

const diametro = document.getElementById("input_diametro");

const barras = document.getElementById("input_barras");




//OBTENEMOS EL BOTON CALCULAR

const boton_calcular = document.getElementById("boton_calcular");




//--------- SECCION 2: RESULTADOS -------

//OBTENEMOS LOS p QUE TENDRAN LOS RESULTADOS

const resultado_w = document.getElementById("resultado_w");

const resultado_alfa = document.getElementById("resultado_alfa");

const resultado_Mu = document.getElementById("resultado_Mu");

const frase_w = document.getElementById("frase_w");

const frase_alfa = document.getElementById("frase_alfa");

const frase_Mu = document.getElementById("frase_Mu");







//---------- SECCION 3: RESULTADOS FINALES -------

//OBTENEMOS EL p QUE TIENE EL RESULTADO FINAL

const resultado_final = document.getElementById("resultado_final");





//----DANDO DATOS LIMITES ----

const wlim = 0.40;
const alfalim = 0.306;

//-----FUNCIONES DE LA WEB ------

function calculo() {
    //PRIMERO DELCARAREMOS LOS VALORES DE LOS INPUTS
    let nb = barras.value;
    let d = diametro.value;
    let coef = 1.75;
    let b = ancho.value;
    let h = alto.value;
    let m = momento.value;
    let fc = resistencia_hormigon.value;
    let fy = fluenia_acero.value;
    // let As = seccion_acero.value;
    if (d == "phi8") {
        valor = 0.5;
    }
    else if (d == "phi10"){
        valor = 0.79;
    }
    else if (d == "phi12"){
        valor = 1.13;
    }
    else if (d == "phi16"){
        valor = 2.01;
    }
    else if (d == "phi20"){
        valor = 3.14;
    }
    else if (d == "phi25"){
        valor = 4.91;
    }
    let As = valor * nb;
    //AHORA DELACAREMOS LOS RESULTADOS
    let w = (As * fy) / (fc * b * h);
    let alfa = w * (1 - (0.59 * w));
    let Mu = (alfa * b * h**2 * fc) / 100000;
    //ACA ESCRIBIREMOS LOS innerText DE LA SECCION 2
    resultado_w.innerText = w.toFixed(2);
    resultado_alfa.innerText = alfa.toFixed(2);
    resultado_Mu.innerText = `${Mu.toFixed(2)} t*m`;
    //ACA VERIFICAREMOS EL COEFICIENTE DE SEGURIDAD
    verif = Mu / m;
    let frase;
    if (verif > coef) {
        frase = `El resultado de la verificacion es ${verif.toFixed(2)}, no verifica`;
    }
    else if (verif < coef){
        frase = `El resultado de la verificacion es ${verif.toFixed(2)}, verifica`;
    }
    resultado_final.innerText = frase;
}

boton_calcular.addEventListener("click", function(){
    calculo();
})