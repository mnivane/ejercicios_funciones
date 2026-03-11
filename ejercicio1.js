function mostrarBienvenida(){
    console.log("Bienvenido a la tienda");
}

function calcularSubtotal(precio, cantidad){
    return precio * cantidad;
}

function calcularDescuento(subtotal){
    if(subtotal > 50000){
        return subtotal * 0.1;
    }else{
        return 0;
    }
}

function calcularTotal(subtotal, descuento){
    return subtotal - descuento;
}

function mostrarResultado(total){
    console.log("El total a pagar es:", total);
}

mostrarBienvenida();

let subtotal = calcularSubtotal(20000,3);
let descuento = calcularDescuento(subtotal);
let total = calcularTotal(subtotal, descuento);

mostrarResultado(total);