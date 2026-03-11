function mostrarInicio(){
    console.log("Sistema de temperatura");
}

function evaluarTemperatura(temp){
    if(temp < 15){
        return "Hace frío";
    }else if(temp >= 15 && temp <= 25){
        return "Clima agradable";
    }else{
        return "Hace calor";
    }
}

function mostrarTemperatura(temp){
    console.log("Temperatura:", temp);
}

function mostrarEstado(estado){
    console.log("Estado del clima:", estado);
}

function finalizar(){
    
}

mostrarInicio();

let temperatura = 28;
let estado = evaluarTemperatura(temperatura);

mostrarTemperatura(temperatura);
mostrarEstado(estado);

finalizar();