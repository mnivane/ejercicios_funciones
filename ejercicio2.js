function ingresarNotas(n1,n2,n3){
    return (n1+n2+n3)/3;
}

function verificarAprobacion(promedio){
    if(promedio >= 3){
        return "Aprobó";
    }else{
        return "Reprobó";
    }
}

function mostrarPromedio(promedio){
    console.log("Promedio:", promedio);
}

function mostrarEstado(estado){
    console.log("Estado:", estado);
}

function iniciarPrograma(){
    console.log("Sistema de notas");
}

iniciarPrograma();

let promedio = ingresarNotas(4,3,5);
let estado = verificarAprobacion(promedio);

mostrarPromedio(promedio);
mostrarEstado(estado);
