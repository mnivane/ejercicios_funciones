  function mostrarTitulo(){
    console.log("Sistema de pedidos de comida");
}

function mostrarMenu(){
    console.log("1. Hamburguesa")
    console.log("2. Pizza")
    console.log("3. Perro caliente")

}

function obtenerPrecio(opcion){
    switch(opcion){
        case 1:
            return 12000;
        case 2:
            return 15000;
        case 3:
            return 8000;
        default:
            return "0"
    }
}

function calcularSubtotal(precio, cantidad){
    return precio * cantidad;
}   

function calcularImpuesto(subtotal){
    return subtotal * 0.19;
}

function calcularTotal(subtotal, impuesto){
    return subtotal + impuesto;
}

function aplicarDescuento(total){
    if(total > 30000){
        return total * 0.9;
    }else{
        return total;
    }
}

function mostrarResultado(total){
    console.log("Total a pagar:", total);
}

mostrarTitulo();
mostrarMenu();

let precio = obtenerPrecio(1);
let subtotal = calcularSubtotal(precio, 2);
let impuesto = calcularImpuesto(subtotal);
let total = calcularTotal(subtotal, impuesto);
let totalFinal = aplicarDescuento(total);   
mostrarResultado(totalFinal);