
//--------- SECCION 1 ---------

//OBTENIENDO LOS INPUTS

const longx =  document.getElementById("input_lx");

const longy =  document.getElementById("input_ly");

const altura =  document.getElementById("input_vh");

const ancho =  document.getElementById("input_vb");

const fluencia_acero =  document.getElementById("input_fy");

const tipo_hormigon = document.getElementById("tipo_hormigon");

const carga_muerta = document.getElementById("input_qd");

const carga_viva = document.getElementById("input_ql");


//OBTENER LA SITUACION DE LOSA

const opciones = document.querySelectorAll(".opcion");

const situacion_seleccionada = document.getElementById("situacion_seleccionada");

const input_hidden = document.getElementById("valor_seleccionado");




//FUNCION CON LA QUE OBTENDREMOS EL VALOR DE LA SITUACION DE LOSA Y CREAR EL EFECTO DE SELECCION

function obtener_situacion_losa(){
    opciones.forEach(op => {
    op.addEventListener("click", function(){
        opciones.forEach(o => o.classList.remove("selected"));
        // marcar la nueva
        op.classList.add("selected");
        // obtener valor
        let valor = op.dataset.name;
        let id = op.dataset.id;
        situacion_seleccionada.textContent = `Configuracion ${id}: ${valor}`;
        input_hidden.value = id; //GUARDA EL VALOR EN INPUT HIDEN()
        });
    });
    function tabla_kalmanok(){
        let id = parseFloat(input_hidden.value);


        switch(id){
            case 1:
                return {
                    epsilon: [0.00, 0.55, 0.60, 0.65, 0.70, 0.75, 0.80, 0.85, 0.90, 0.95, 1.00],
                    CMx: [0.0965, 0.0892, 0.0820, 0.0750, 0.0683, 0.0619, 0.0560, 0.0506, 0.0456, 0.0410, 0.0368],
                    CMy: [0.0174, 0.0210, 0.0243, 0.0273, 0.0298, 0.0318, 0.0334, 0.0348, 0.0359, 0.0365, 0.0368],
                    Rx: [0.269, 0.268, 0.267, 0.266, 0.265, 0.263, 0.261, 0.259, 0.256, 0.253, 0.250],
                    Ry: [0.731, 0.641, 0.566, 0.502, 0.450, 0.404, 0.364, 0.330, 0.300, 0.274, 0.250],
                };
            case 2:
                return {
                    epsilon: [0.00, 0.55, 0.60, 0.65, 0.70, 0.75, 0.80, 0.85, 0.90, 0.95, 1.00],
                    CMx: [0.0965, 0.0892, 0.0820, 0.0750, 0.0683, 0.0619, 0.0560, 0.0506, 0.0456, 0.0410, 0.0368],
                    CMy: [0.0174, 0.0210, 0.0243, 0.0273, 0.0298, 0.0318, 0.0334, 0.0348, 0.0359, 0.0365, 0.0368],
                    Rx: [0.269, 0.268, 0.267, 0.266, 0.265, 0.263, 0.261, 0.259, 0.256, 0.253, 0.250],
                    Ry: [0.731, 0.641, 0.566, 0.502, 0.450, 0.404, 0.364, 0.330, 0.300, 0.274, 0.250],
                };
            case 3:
                return {
                    epsilon: [0.00, 0.55, 0.60, 0.65, 0.70, 0.75, 0.80, 0.85, 0.90, 0.95, 1.00],
                    CMx: [0.0965, 0.0892, 0.0820, 0.0750, 0.0683, 0.0619, 0.0560, 0.0506, 0.0456, 0.0410, 0.0368],
                    CMy: [0.0174, 0.0210, 0.0243, 0.0273, 0.0298, 0.0318, 0.0334, 0.0348, 0.0359, 0.0365, 0.0368],
                    Rx: [0.269, 0.268, 0.267, 0.266, 0.265, 0.263, 0.261, 0.259, 0.256, 0.253, 0.250],
                    Ry: [0.731, 0.641, 0.566, 0.502, 0.450, 0.404, 0.364, 0.330, 0.300, 0.274, 0.250],
                };
            case 4:
                return {
                    epsilon: [0.00, 0.55, 0.60, 0.65, 0.70, 0.75, 0.80, 0.85, 0.90, 0.95, 1.00],
                    CMx: [0.0965, 0.0892, 0.0820, 0.0750, 0.0683, 0.0619, 0.0560, 0.0506, 0.0456, 0.0410, 0.0368],
                    CMy: [0.0174, 0.0210, 0.0243, 0.0273, 0.0298, 0.0318, 0.0334, 0.0348, 0.0359, 0.0365, 0.0368],
                    Rx: [0.269, 0.268, 0.267, 0.266, 0.265, 0.263, 0.261, 0.259, 0.256, 0.253, 0.250],
                    Ry: [0.731, 0.641, 0.566, 0.502, 0.450, 0.404, 0.364, 0.330, 0.300, 0.274, 0.250],
                };
            default:
                return "Hola";
        };
    
    };
    let tabla = tabla_kalmanok();
    /*
    if(tabla){
        document.write(tabla.CMx[0]);
    }
    else {
        "Hola"
    }*/
    return tabla;
}

obtener_situacion_losa();

const tablas = obtener_situacion_losa();





//SE OBTIENE EL BOTON CALCULAR
/*
const aceptar_btn =  document.getElementById("aceptar_btn");

*/
const calcular_btn =  document.getElementById("calcular_btn");

aceptar_btn.addEventListener("click", function(){
        document.write(input_hidden.value);
        calcular_btn.addEventListener("click", function(){
            document.write("hola")
        })

});
/*
aceptar_btn.addEventListener("click", function(){
    obtener_situacion_losa();
    calcular_btn.addEventListener("click", function(){
        document.write(tabla.CMx[6]);
    });
});


/*



//------ SECCION 2 ------

//SE OBTIENE EL CONTENEDOR DE LA SECCION 2

const tabla_user =  document.getElementById("tabla_user");

const tabla_result =  document.getElementById("tabla_result");

const tabla_x =  document.getElementById("tabla_x");

const tabla_y =  document.getElementById("tabla_y");






//------ SECCION 3 FUNCIONES ------

function valores_inputs(){ //OBTENIENDO LOS VALORES DE LOS INPUTS
    let lx = longx.value;
    let ly = longy.value;
    if (lx == "" || ly == ""){
        lx = 3.5;
        ly = 3.2;
    }
    let vh = altura.value;
    let vb = ancho.value;
    if (vb == "" || vh == ""){
        vb = 20;
        vh = 40;
    }
    let fc = tipo_hormigon.value;
    let fy = fluencia_acero.value;
    if (fy == ""){
        fy = 42;
    }
    let qd = carga_muerta.value;
    let ql = carga_viva.value;
    if(qd == "" || ql == ""){
        qd = 4;
        ql = 2;
    };
    //ESTOS VALORES SON LOS DEL EJEMPLO. NO SIEMPRE SON ESTOS:
    let CMx = tabla.CMx[8];
    let CMy = 0.0359;
    let CRx = 0.256;
    let CRy = 0.300;
    return [lx, ly, vh, vb, fc, fy, qd, ql, CMx, CMy, CRx, CRy];
    
}



/*--------- FUNCION DEL CALCULO CON LOS DATOS OBTENIDOS ----- */
/*
function calculo(){
    let [lx, ly, vh, vb, fc, fy, qd, ql, CMx, CMy, CRx, CRy] = valores_inputs(); //LOS VALORES LOS INPUTS
    let ß = (Math.max(lx, ly) / Math.min(lx, ly)).toFixed(2);
    let lm = Math.max((lx - (vb / 100)), (ly - (vb / 100)));
    let h = ((lm * (0.80 + ((fy * 10) / 1400))) / (36 + (9 *  ß))*100).toFixed(2);
    if (h < 9){
        h = 9;
    }
    let qu = Math.max((1.4 * qd), (1.2 * qd) + (1.6 * ql));
    let ε = (Math.min(lx, ly) / Math.max(lx, ly)).toFixed(2);
    let lmn = Math.min(lx, ly);
    let Mx = (CMx * qu * lmn**2).toFixed(3);
    let My = (CMy * qu * lmn**2).toFixed(3);
    let Rx = (CRx * qu * lmn**2).toFixed(3);
    let Ry = (CRy * qu * lmn**2).toFixed(3);
    let rec = 2;
    let d = h - (rec + 0.5);
    let ß1 = 0.85;
    let Mu = (Math.max(Mx, My)).toFixed(2);
    let Mn = (Mu / 0.9).toFixed(2);
    let b = 100; //SE CONSIDERA UNA BASE DE 100CM PARA LOSA
    let mn = ((Mn * 100) / (0.85 * fc * b * d**2)).toFixed(2);
    let Ka = (1 - Math.sqrt(1-(2*mn))).toFixed(2);
    let As = ((0.85 * fc * b * Ka * d) / fy).toFixed(2);
    let db = 8; //EN mm
    let canby= 5;
    let sep = 100 / canby; //EN cm
    let Asrealx = ((Math.PI * ((db / 10)**2)) / (4 * (sep / 100))).toFixed(2);
    let p = (Asrealx /  (b * h)).toFixed(4);
    let sepBarras = (Math.min(2.5 * h, 25 * (db / 10), 30)).toFixed(2);
    let dy = h - (rec + 0.5) - 1;
    let Mny = (My / 0.9).toFixed(2);
    let mny = ((Mny * 100) / (0.85 * fc * b * dy**2)).toFixed(2);
    let Kay = (1 - Math.sqrt(1-(2*mny))).toFixed(2);
    let Asy = ((0.85 * fc * b * Kay * dy) / fy).toFixed(2);
    let Asrealy = ((Math.PI * ((db / 10)**2)) / (4 * (sep / 100))).toFixed(2);
    let py = (Asrealy /  (b * h)).toFixed(4);
    return [ß, h, qu, ε, Mx, My, Rx, Ry, d, Mu, Mn, mn, Ka, As, Asrealx, p, sepBarras, dy, Mny, mny, Kay, Asy, Asrealy, py];
}

/*--------------------------------------------------- */


/*--------- FUNCION DEL CALCULO CON LOS DATOS OBTENIDOS ----- */
/*
function crear_tabla() {
    let [lx, ly, vh, vb, fc, fy, qd, ql, CMx, CMy, CRx, CRy] = valores_inputs(); //LOS VALORES LOS INPUTS
    let [ß, h, qu, ε, Mx, My, Rx, Ry, d, Mu, Mn, mn, Ka, As, Asrealx, p, sepBarras, dy, Mny, mny, Kay, Asy, Asrealy, py] = calculo(); //LOS VALORES DEL CALCULO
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
    const fila_lx = crearFila("lx", lx, "m", "Largo en X");

    const fila_ly = crearFila("ly", ly, "m", "Largo en Y");

    const fila_viga = crearFila("Viga", vb + "x" + vh, "cm", "Dimensiones de la Viga");

    const fila_fc = crearFila("f'c", fc, "kg/cm²", "Resistencia del Hormgion");

    const fila_fy = crearFila("fy", fy, "kg/cm²", "Fluencia del Acero");

    const fila_ß = crearFila("ß", ß, "Sin unidad", "Coeficiente Beta");

    const fila_h = crearFila("h", h, "cm", "Altura losa");

    const fila_qd = crearFila("Qd", qd, "Kn/m²", "Carga Muerta");

    const fila_ql = crearFila("Ql", ql, "Kn/m²", "Carga Viva");

    //COMIENZAN LAS FILAS DE RESULTADOS DE CALUCLO
    const fila_qu = crearFila("Qu", qu, "Kn/m²", "Carga Ultima");

    const fila_ε = crearFila("ε", ε, "Sin Unidad", "Coeficiente Epsilon");
    
    const fila_CMx = crearFila("CMx", CMx, "Sin Unidad", "Coeficiente Tabla Momento X");

    const fila_CMy = crearFila("CMy", CMy, "Sin Unidad", "Coeficiente Tabla Momento y");

    const fila_CRx = crearFila("CRx", CRx, "Sin Unidad", "Coeficiente Tabla Reaccion X");

    const fila_CRy = crearFila("CRy", CRy, "Sin Unidad", "Coeficiente Tabla Reaccion Y");

    const fila_Mx = crearFila("Mx", Mx, "Kn*m", "Momento en X");

    const fila_My = crearFila("My", My, "Kn*m", "Momento en y");

    const fila_Rx = crearFila("Rx", Rx, "Kn", "Reaccion en X");

    const fila_Ry = crearFila("Ry", Ry, "Kn", "Reaccion en Y");


    const fila_d = crearFila("dx", d, "cm", "Altura Util X");

    const fila_Mu = crearFila("Mux", Mu, "Kn*m", "Momento Ultimo X");

    const fila_Mn = crearFila("Mnx", Mn, "Kn*m", "Momento Nominal  X");

    const fila_mn = crearFila("mnx", mn, "Sin Unidad", "Momento especifico  X");

    const fila_Ka = crearFila("Kax", Ka, "Sin Unidad", "Coeficiente Ka  X");

    const fila_As = crearFila("Asx", As, "cm²", "Seccion Acero  X");

    const fila_Asrealx = crearFila("Asrealx", Asrealx, "cm²", "Seccion Acero Real  X");

    const fila_p= crearFila("px", p, "Sin Unidad", "Cuantia en X");

    const fila_sepBarras= crearFila("sepBarras", sepBarras, "cm", "Separacion Maxima");

    const fila_dy = crearFila("dy", dy, "cm", "Altura Util Y");

    const fila_Mny = crearFila("Mny", Mny, "Kn*m", "Momento Nominal Y");

    const fila_mny = crearFila("mny", mny, "Sin Unidad", "Momento especifico Y");

    const fila_Kay = crearFila("Kay", Kay, "Sin Unidad", "Coeficiente Ka Y");

    const fila_Asy = crearFila("Asy", Asy, "cm²", "Seccion Acero Y");

    const fila_Asrealy = crearFila("Asrealy", Asrealy, "cm²", "Seccion Acero Real Y");

    const fila_py= crearFila("py", py, "Sin Unidad", "Cuantia Y");



    tabla_user.append(fila_lx, fila_ly, fila_viga, fila_fc, fila_fy, fila_qd, fila_ql,);

    tabla_result.append(fila_ß, fila_h, fila_qu, fila_ε, fila_CMx, fila_CMy, fila_CRx, fila_CRy, fila_Mx, fila_My, fila_Rx, fila_Ry);

    tabla_x.append(fila_d, fila_Mu, fila_Mn, fila_mn, fila_Ka, fila_As, fila_Asrealx, fila_p, fila_sepBarras);

    tabla_y.append(fila_dy, fila_Mny, fila_mny, fila_Kay, fila_Asy, fila_Asrealy, fila_py);

};


//----SECCION 4 ACCION DEL BOTON ----

calcular_btn.addEventListener("click", function(){
    crear_tabla();
}, {once:true});



/*
calcular_btn.addEventListener("click", function(){
    crear_tabla();
}, {once:true})*/