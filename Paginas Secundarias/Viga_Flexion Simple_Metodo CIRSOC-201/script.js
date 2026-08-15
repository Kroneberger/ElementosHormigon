
/*---------- SECCION 1: OBTENIENDO DATOS PARA PREDIMENSIONADO -----*/

const opciones = document.querySelectorAll(".opcion");

const largo = document.getElementById("input_l");

const inputHidden = document.getElementById("inputHidden");

//----SECCION 2: OBTENER LOS DATOS DE LOS INPUTS------*/

const ancho = document.getElementById("input_b");

const alto = document.getElementById("input_h");

const resistencia_hormigon = document.getElementById("input_fc");

const fluencia_acero = document.getElementById("input_fy");

const carga_muerta = document.getElementById("input_qd");

const carga_viva = document.getElementById("input_ql");



// ----- AHORA OBTENDREMOS EL BOTON ------

const boton_calcular = document.getElementById("boton_calcular");



//-------SECCION 2: OBTENER LAS TABLAS QUE TENDRAN LOS RESULTADOS -------



const tabla_user = document.getElementById("tabla_user");

const tabla_result = document.getElementById("tabla_result");

const tabla_As = document.getElementById("tabla_As");

const tabla_armadura = document.getElementById("tabla_armadura");

const opcionesArmadura = document.getElementById("opcionesArmadura");


const confirmar_btn = document.getElementById("confirmarOp");

const tabla_armaduraFinal = document.getElementById("tabla_armaduraFinal");

/* ---------------------------------*/

/*------- INPUTS HIDDEN -------*/


const hiddenValue = document.getElementById("vValor");

const hiddenGeneral = document.getElementById("vGeneral");


/*------------------*/

/*---------- TABLAS BODYS -----------*/



const bodyTablaPrincipal = document.querySelectorAll(".tablaPrincipal .bodyTablaPrincipal");

/*------------------*/


/*---------------*/

const borrarBtn = document.getElementById("borrarBtn");

const repetirBtn = document.getElementById("repetirBtn");

const guardar = document.getElementById("guardarBtn")

/*----------- ---------*/

const incio = document.getElementById("inicio");


/* ---------------- TABLA ACEROS ----------------*/

const tabla = [
    phi6 = [0.28, 0.57, 0.85, 1.13, 1.41, 1.70, 1.98, 2.26, 2.54, 2.83, 3.11, 3.39, 3.67, 3.96, 4.24, 4.52, 4.80, 5.09, 5.37, 5.65],
    phi8 = [0.50, 1.01, 1.51, 2.01, 2.51, 3.02, 3.52, 4.02, 4.52, 5.03, 5.53, 6.03, 6.53, 7.04, 7.54, 8.04, 8.54, 9.05, 10.05],
    phi10 = [0.79, 1.57, 2.36, 3.14, 3.93, 4.74, 5.50, 6.28, 7.07, 7.85, 8.64, 9.43, 10.21, 11.00, 11.78, 12.57, 12.35, 14.14, 14.92, 15.71],
    phi12  = [1.13, 2.26, 3.39, 4.52, 5.65, 6.79, 7.92, 9.05, 10.18, 11.31, 12.44, 13.58, 14.40, 15.84, 16.97, 18.10, 19.23, 20.37, 21.50, 22.63],
    phi16  = [2.01, 4.02, 6.03, 8.04, 10.05 ,12.06, 14.07, 16.08, 18.10, 20.11, 22.12, 24.13, 26.14, 28.15, 30.16, 32.17, 34.18, 36.20, 38.21, 40.22],
    phi20  = [3.14, 6.28, 9.42, 12.57 ,15.71, 18.85, 21.99, 25.13, 28.27, 31.42, 34.55, 37.69, 40.84, 43.98, 47.12, 50.26, 53.40, 56.54, 59.68, 62.83],
    phi25  = [4.91, 9.82, 14.73 ,19.63, 24.54, 29.45, 34.36, 39.27 ,44.18, 49.09, 54.00, 58.91, 63.82, 68.73, 73.64, 78.55, 83.46, 88.37, 93.27, 98.18],
];


/*------------ FUNCIONES DE LA APP --------*/

function situacionViga() {
    opciones.forEach(op => {
        op.addEventListener("click", function() {
            opciones.forEach(o => o.classList.remove("selected"));

            op.classList.add("selected");

            let valor = op.dataset.value;
            let desc = op.dataset.name;
            let id = op.dataset.id;
            inputHidden.value = valor;
            predimensionado(inputHidden.value); //Se tiene que llamar a la funcion que usara el valor
        });
    });
}
function predimensionado(valor){
    let m = parseFloat(valor);
    let luz = largo.value;
    if (luz == ""){
        luz = 5;
    }
    let h = (Math.round((parseFloat(luz / m) * 100) / 5) * 5) / 100; //POR 100 PARA QUE DE cm
    return [luz, h];
}

function apagarSituacionViga(){
    opciones.forEach(op => {
        opciones.forEach(op => op.classList.remove("selected"));
        inputHidden.value = "";
        });
}

situacionViga();



function valores_inputs(){ //OBTENIENDO LOS VALORES DE LOS INPUTS
    let b = ancho.value;
    if (b == ""){
        b = 0.2;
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
    return [b, fc, fy, qd, ql];
    
}



function calculo() {
    let [l, h] = predimensionado(inputHidden.value);
    let [b, fc, fy, qd, ql] = valores_inputs();
    //COMIENZA EL CALCULO
    let d = h - 0.03; //3CM SON DE 2.5cm RECUBRIMIENTO + 1/2 Ø barra (Ø10)
    //VALORES DE MATERIALES
    let qu = Math.max(1.4 * qd , (1.2 * qd) + (1.6 * ql));
    let Mu = (qu * l**2) / 8;
    let Mn = Mu / 0.9;
    let mn = Mn / (0.85 * (fc * 1000) * b * d**2); //fc SE PASA A Kg/cm²
    let Ka = 1 - (Math.sqrt(1 - (2 * mn)));
    let verifKa;
    if (Ka < 0.318 && Ka > 1.4 / (0.85 * fc)){
        verifKa = `El valor de Ka es ${Ka}, verifica`;
    }
    else {
        verifKa = `El valor de Ka es ${Ka}, no verifica`
        Ka = "";
    }
    console.log(verifKa);
    let a = Ka * d;
    let resC = 0.85 * fc * a * b;
    let As = ((resC / fy) * 10000).toFixed(2);
    return [d, qu, Mu, Mn, mn, Ka, a, As];
}

function armadura() {
    let [l, h] = predimensionado(inputHidden.value);
    let [b, fc, fy, qd, ql] = valores_inputs();
    let [d, qu, Mu, Mn, mn, Ka, a, As] = calculo();
    let buscado = As;
    let fila = -1;
    let columna = -1;
    let valores = [];
    let nb = []
    for (let f = 0; f < tabla.length; f++){
        for(let v = 0; v < tabla[f].length; v++){
            if (tabla[f][v] >= buscado){
                valores.push(tabla[f][v]); // Para Retornara Valor
                nb.push(v + 1); //Aca lo que devuelve es el indiice, y yo le agrego + 1 para que me de la cantidad de barras
                break;
            }
        }
    }
    return [valores, nb];
}


function crear_tabla() {
    let [l, h] = predimensionado(inputHidden.value);
    let [b, fc, fy, qd, ql] = valores_inputs(); //LOS VALORES LOS INPUTS
    let [d, qu, Mu, Mn, mn, Ka, a, As] = calculo(); //LOS VALORES DEL CALCULO
    let [valores, nb] = armadura();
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
    
    const fila_h = crearFila("h", h, "m", "Alto de la Viga (Predim)");
    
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

    let phi6 = valores[0];
    let phi8 = valores[1];
    let phi10 = valores[2];
    let phi12 = valores[3];
    let phi16 = valores[4];
    let phi20 = valores[5];
    let phi25 = valores[6];

    let nb6 = nb[0];
    let nb8 = nb[1];
    let nb10 = nb[2];
    let nb12 = nb[3];
    let nb16 = nb[4];
    let nb20 = nb[5];
    let nb25 = nb[6];
    

    let seps = [];
    let frase;
    let db = [0.6, 0.8, 1, 1.2, 1.6, 2.0, 2.5]; //DIAMETROS EN cm
    let frases = [];
    for (let s = 0; s <=  nb.length; s++) {
        sep = ((b  * 100) - 5 - (nb[s] * db[s])) / (nb[s] - 1)
        if (parseInt(nb[s]) > 2){
            if (sep < 2.5) {
                frase = `Descartada. No Cumple Sep.min. Sep = ${sep.toFixed(2)}cm`;
            } else {
                frase = `Aceptada`;
            }
        }
        else if (parseInt(nb[s]) < 2){
            frase = `Descartada. Solo Una Barra`;
        }
        else {
            frase = `Aceptada`;
        }
        frases.push(frase);
    }

    const fila_phi6 = crearFila("Ø6", phi6, nb6, `${nb6}Ø6. ${frases[0]}.`);
    
    const fila_phi8 = crearFila("Ø8", phi8, nb8, `${nb8}Ø8. ${frases[1]}.`);
    
    const fila_phi10= crearFila("Ø10", phi10, nb10, `${nb10}Ø10. ${frases[2]}.`);
    
    const fila_phi12 = crearFila("Ø12", phi12, nb12, `${nb12}Ø12. ${frases[3]}.`);
    
    const fila_phi16 = crearFila("Ø16", phi16, nb16, `${nb16}Ø16. ${frases[4]}.`);

    const fila_phi20 = crearFila("Ø20", phi20, nb20, `${nb20}Ø20. ${frases[5]}.`);
    
    const fila_phi25 = crearFila("Ø25", phi25, nb25, `${nb25}Ø25. ${frases[6]}.`);
    
    
    const op6 = crearOpcion(nb6, "Ø6");
    
    const op8 = crearOpcion(nb8, "Ø8");
    
    const op10 = crearOpcion(nb10, "Ø10");
    
    const op12 = crearOpcion(nb12, "Ø12");
    
    const op16 = crearOpcion(nb16, "Ø16");
    
    const op20 = crearOpcion(nb20, "Ø20");
    
    const op25 = crearOpcion(nb25, "Ø25");

    tabla_user.append(fila_b, fila_h, fila_l, fila_fc, fila_fy, fila_qd, fila_ql);
    
    tabla_result.append(fila_d, fila_qu, fila_Mu, fila_Mn, fila_mn, fila_Ka, fila_a);
    
    tabla_As.append(fila_As);
    
    tabla_armadura.append(fila_phi6, fila_phi8, fila_phi10, fila_phi12, fila_phi16, fila_phi20, fila_phi25);
    
};

function crearOpcion(barras, diametro){
    const div = document.createElement("div");

    const numb  = document.createElement("h4");
    numb.textContent = barras;

    const diam  = document.createElement("h4");
    diam.textContent = diametro; 

    div.append(barras, diametro);
    return div;
}

function frasesFunction() {
    let sep;
    let frase;
    let db = [0.6, 0.8, 1, 1.2, 1.6, 2.0, 2.5]; //DIAMETROS EN cm
    let [b, fc, fy, qd, ql] = valores_inputs();
    let [valores, nb] = armadura();
    let frases = [];
    for (let s = 0; s <  nb.length - 1; s++) {
        sep = ((b  * 100) - 5 - (nb[s] * db[s])) / (nb[s] - 1)
        if (parseInt(nb[s]) > 2){
            if (sep < 2.5) {
                frase = `Descartada. No Cumple Sep.min. Sep = ${sep.toFixed(2)}cm`;
            } else {
                frase = `Aceptada`;
            }
        }
        else if (parseInt(nb[s]) < 2){
            frase = `Descartada. Solo Una Barra`;
        }
        else {
            frase = `Aceptada`;
        }
        frases.push(frase);
    }
    return frases;
}

function verificarOp(){
    let [b, fc, fy, qd, ql] = valores_inputs();
    let frases = frasesFunction();
    let opciones = [];
    let sep;
    let filasFinal = [];
    let [valores, nb] = armadura();
    let db = [0.6, 0.8, 1, 1.2, 1.6, 2.0, 2.5];
    let diametros = [6, 8, 10, 12, 16, 20, 25]
    for (let op = 0; op <= frases.length ; op++) {
        sep = ((b  * 100) - 5 - (nb[op] * db[op])) / (nb[op] - 1)
        let name = `Opcion${op + 1}`;
        if (frases[op] == `Aceptada`) {
            name = crearOpcion(nb[op], `Ø${diametros[op]}`);
            name.dataset.name = `${nb[op]}Ø${diametros[op]} Sep: ${sep}cm`;
            name.dataset.value = valores[op];
            opciones.push(name);
        }
    }
    return opciones;
}

function agregarOpcionesArmadura() {
    let filaOp = verificarOp();
    for (let a = 0; a <= filaOp.length ; a++){
        opcionesArmadura.appendChild(filaOp[a]);
        filaOp[a].addEventListener("click", function (){
            filaOp.forEach(o => o.classList.remove("opSelected"));
            filaOp[a].classList.add("opSelected");
            let valor = filaOp[a].dataset.value;
            let descripcion = filaOp[a].dataset.name;
            hiddenValue.value = valor;
            hiddenGeneral.value = descripcion;
            let nn = 0;
            nn++;
            crearFilaFinal(nn, hiddenValue.value, hiddenGeneral.value);
        })
    }
}



function crearFilaFinal(viga, valor, armadura){
    const tr1 = document.createElement("tr");
    
    const tdViga1 = document.createElement("td");
    tdViga1.textContent = viga;
    
    const tdValor1 = document.createElement("td");
    tdValor1.textContent = valor;
    
    const tdArmadura1 = document.createElement("td");
    tdArmadura1.textContent = armadura;
    
    tr1.append(tdViga1, tdValor1, tdArmadura1);
    return tr1;

}

let num = 0;

function crearTablaFinal() {
    num++;
    if (hiddenGeneral.value != "" && hiddenValue.value != "") {
        const valorFinal = crearFilaFinal(num, hiddenValue.value, hiddenGeneral.value);
        tabla_armaduraFinal.append(valorFinal);
        console.log("Opcion Confimada");
    }
    else {
        console.log("No se ha seleccionado ninguna opcion");
    }
}

function redireccionar(href){
    window.location.href = href;
}








/*---------- FUNCION BOTON CALCULAR --------*/

boton_calcular.addEventListener("click", function() {
    crear_tabla();
    agregarOpcionesArmadura();
}, {once:true})

confirmar_btn.addEventListener("click", function(){ //PERMITE APRETAR UNA VEZ EL BOTON
    crearTablaFinal();
    redireccionar("#tabla_armaduraFinal");
    numv++;
},{once:true});

repetirBtn.addEventListener("click", function(){ 
    console.log("Has apretado el boton de Repetir")
    let tablas = [tabla_user, tabla_result, tabla_As, tabla_armadura, opcionesArmadura ];
    tablas.forEach(tabla => {
        tabla.innerHTML = "";
    })
     //AL APRETAR EL BOTON REPETIR, DEJA REPETIR UNA VEZ MAS EL BOTON CONFIRMAR Y CALCULAR
    boton_calcular.addEventListener("click", function() {
        crear_tabla();
        agregarOpcionesArmadura();
    }, {once:true})
    confirmar_btn.addEventListener("click", function(){
        crearTablaFinal();
        redireccionar("#tabla_armaduraFinal");
    },{once:true});
    apagarSituacionViga();
    redireccionar("#inicio");
})

let numv = 5;
numv++;
const vigaStorage = {
    designacion: `V-${numv}`,
    valor: hiddenValue.value,
    descripcion: hiddenGeneral.value,
}

/*--------- BOTONES SECUNDARIOS (FONDO) ---------*/


borrarBtn.addEventListener("click", function(){
    localStorage.clear();
    console.log("Se ha Borrado los Datos")
})

guardar.addEventListener("click", function(){
    localStorage.setItem(`Viga ${numv}`, JSON.stringify(vigaStorage));
    let datosGuardados = localStorage.getItem(`Viga ${numv}`);
    let resultadosRecuperados = JSON.parse(datosGuardados);
    console.log(resultadosRecuperados);
    console.log("Se Han Guardado los Datos");
})

