
const losaMaciza = document.getElementById("losaMaciza");

const viga = document.getElementById("viga");

const columna = document.getElementById("columna");

const base = document.getElementById("base");


function href(opcion, ruta) {
    opcion.addEventListener("click", function(){
        window.location.href = ruta;
    })
}

href(losaMaciza, "Paginas Secundarias/Losa Maciza/index.html");

href(viga, "Paginas Secundarias/Viga_Flexion Simple_Metodo CIRSOC-201/index.html");

href(columna, "Paginas Secundarias/Columnas/index.html");

href(base, "Paginas Secundarias/Bases Aisladas/index.html");