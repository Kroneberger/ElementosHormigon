//----SECCION 1: OBTENER LOS DATOS DE LOS INPUTS-------



const ancho = document.getElementById("input_b");

const alto = document.getElementById("input_h");

const largo = document.getElementById("input_l");

const resistencia_hormigon = document.getElementById("input_fc");

const resitencia_acero = document.getElementById("input_fy");

const carga_muerta = document.getElementById("input_qd");

const carga_viva = document.getElementById("input_ql");


// ----- AHORA OBTENDREMOS EL BOTON ------

const boton_calcular = document.getElementById("boton_calcular");



//-------SECCION 2: OBTENER LOS p QUE TENDRAN LOS RESULTADOS -------

const resultado_As = document.getElementById("resultado_As");

const resultado_Ka = document.getElementById("resultado_Ka");






// ------- FUNCIONES DE LA APP -----------

function calculo_As() {
    //VALORES GEOMETRICOS
    let b = ancho.value;
    let h = alto.value;
    let l = largo.value;
    let fc = resistencia_hormigon.value;
    let fy = resitencia_acero.value;
    //VALORES DE CARGAS
    let Qd = carga_muerta.value;
    let Ql = carga_viva.value;
    //VALORES SI ESTAN VACIOS;
    if (b == "" || h == "" || l == ""){
        b = 0.2;
        h = 0.29;
        l = 5;
    }
    if (fc == "" || fy == ""){
        fc = 21;
        fy = 420;
    }
    if (Qd == "" || Ql == "" ){
        Qd = 6.40;
        Ql = 2;
    }
    //COMIENZA EL CALCULO
    let d = h - 0.03; //3CM SON DE 2.5cm RECUBRIMIENTO + 1/2 Ø barra (Ø10)
    //VALORES DE MATERIALES
    let Qu = Math.max(1.4 * Qd , (1.2 * Qd) + (1.6 * Ql));
    let Mu = (Qu * l**2) / 8;
    let Mn = Mu / 0.9;
    let mn = Mn / (0.85 * (fc * 1000) * b * d**2); //fc SE PASA A Kg/cm²
    let Ka = 1 - (Math.sqrt(1 - (2 * mn)));
    let verifKa;
    if (Ka < 0.318 && Ka > 1.4 / (0.85 * fc)){
        verifKa = `El valor de Ka es ${Ka.toFixed(3)}, verifica`;
    }
    else {
        verifKa = `El valor de Ka es ${Ka.toFixed(3)}, no verifica`
    }
    let a = Ka * d;
    let resC = 0.85 * fc * a * b;
    let As = ((resC / fy) * 10000).toFixed(2);
    //SE ESCRIBE EL RESULTADO
    resultado_Ka.innerText = verifKa;
    resultado_As.innerText = `La seccion de acero es de ${As}cm²`;
}

boton_calcular.addEventListener("click", function() {
    calculo_As();
})