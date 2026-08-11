//----SECCION 1: OBTENER LOS DATOS DE LOS INPUTS-------



const ancho = document.getElementById("input_b");

const alto = document.getElementById("input_h");

const largo = document.getElementById("input_l");

const resistencia_hormigon = document.getElementById("input_fc");

const fluencia_acero = document.getElementById("input_fy");

const carga_muerta = document.getElementById("input_qd");

const carga_viva = document.getElementById("input_ql");


// ----- AHORA OBTENDREMOS EL BOTON ------

const boton_calcular = document.getElementById("boton_calcular");



//-------SECCION 2: OBTENER LOS p QUE TENDRAN LOS RESULTADOS -------

const resultado_As = document.getElementById("resultado_As");

const resultado_Ka = document.getElementById("resultado_Ka");

const tabla_user = document.getElementById("tabla_user");

const tabla_result = document.getElementById("tabla_result");

const tabla_As = document.getElementById("tabla_As");





function valores_inputs(){ //OBTENIENDO LOS VALORES DE LOS INPUTS
    let b = ancho.value;
    let h = alto.value;
    let l = largo.value;
    if (b == "" || h == "" || l == ""){
        b = 0.2;
        h = 0.29;
        l = 5;
    }
    let fc = resistencia_hormigon.value;
    let fy = fluencia_acero.value;
    if (fy == "" || fc == ""){
        fc = 21;
        fy = 420;
    }
    let qd = carga_muerta.value;
    let ql = carga_viva.value;
    if(qd == "" || ql == ""){
        qd = 6.40;
        ql = 2;
    };
    return [l, h, b, fc, fy, qd, ql];
    
}

// ------- FUNCIONES DE LA APP -----------

function calculo() {
    let [l, h, b, fc, fy, qd, ql] = valores_inputs();
    //COMIENZA EL CALCULO
    let d = h - 0.03; //3CM SON DE 2.5cm RECUBRIMIENTO + 1/2 Ø barra (Ø10)
    //VALORES DE MATERIALES
    let qu = (Math.max(1.4 * qd , (1.2 * qd) + (1.6 * ql))).toFixed(2);
    let Mu = ((qu * l**2) / 8).toFixed(2);
    let Mn = (Mu / 0.9).toFixed(2);
    let mn = (Mn / (0.85 * (fc * 1000) * b * d**2)).toFixed(2); //fc SE PASA A Kg/cm²
    let Ka = (1 - (Math.sqrt(1 - (2 * mn)))).toFixed(3);
    let verifKa;
    if (Ka < 0.318 && Ka > 1.4 / (0.85 * fc)){
        verifKa = `El valor de Ka es ${Ka}, verifica`;
    }
    else {
        verifKa = `El valor de Ka es ${Ka}, no verifica`
    }
    let a = (Ka * d).toFixed(2);
    let resC = 0.85 * fc * a * b;
    let As = ((resC / fy) * 10000).toFixed(2);
    return [d, qu, Mu, Mn, mn, Ka, a, As];
}


function crear_tabla() {
    let [l, h, b, fc, fy, qd, ql] = valores_inputs(); //LOS VALORES LOS INPUTS
    let [d, qu, Mu, Mn, mn, Ka, a, As] = calculo(); //LOS VALORES DEL CALCULO
    function crearFila(tipo, valor, unidad, significado){
        const tr = document.createElement("tr");
        
        const tdTipo = document.createElement("td");
        tdTipo.textContent = tipo;
        
        const tdValor = document.createElement("td");
        tdValor.textContent = valor;
        
        const tdUnidad = document.createElement("td");
        tdUnidad.textContent = unidad;
        
        const tdSignificado = document.createElement("td");
        tdSignificado.textContent = significado;
        
        tr.append(tdTipo, tdValor, tdUnidad, tdSignificado);
        return tr;
        
    }
    //FILAS DE DATOS DEL EJERCICIO
    const fila_b = crearFila("b", b, "m", "Ancho de la Viga");
    
    const fila_h = crearFila("h", h, "m", "Alto de la Vuga");
    
    const fila_l = crearFila("l", l, "m", "Largo de la Viga");
    
    const fila_fc = crearFila("f'c", fc, "MPa", "Resistencia del Hormgion");
    
    const fila_fy = crearFila("fy", fy, "MPa", "Fluencia del Acero");
    
    const fila_qd = crearFila("Qd", qd, "Kn/m", "Carga Muerta");
    
    const fila_ql = crearFila("Ql", ql, "Kn/m", "Carga Viva");
    
    //COMIENZAN LAS FILAS DE RESULTADOS DE CALUCLO
    const fila_d = crearFila("d", d, "m", "Altura Util");

    const fila_qu = crearFila("Qu", qu, "Kn/m", "Carga Ultima");
    
    const fila_Mu = crearFila("Mu", Mu, "Kn*m", "Momento Ultimo");

    const fila_Mn = crearFila("Mn", Mn, "Kn*m", "Momento Nominal");

    const fila_mn = crearFila("mn", mn, "Sin Unidad", "Momento Especifico");

    const fila_Ka = crearFila("Ka", Ka, "Sin Unidad", "Coeficiente Ka");

    const fila_a = crearFila("a", a, "m", "Altura Bloque de Tensiones");

    const fila_As = crearFila("As", As, "cm²", "Seccion de Acero");

    tabla_user.append(fila_b, fila_h, fila_l, fila_fc, fila_fy, fila_qd, fila_ql);
    
    tabla_result.append(fila_d, fila_qu, fila_Mu, fila_Mn, fila_mn, fila_Ka, fila_a);
    
    tabla_As.append(fila_As);
    
};


boton_calcular.addEventListener("click", function() {
    crear_tabla();
})