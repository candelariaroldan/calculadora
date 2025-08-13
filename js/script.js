const displayValorAnterior = document.getElementById("valor-anterior");
const displayValorActual = document.getElementById("valor-actual");
const botonesNumeros = document.querySelectorAll(".numero")
const botonesOperadores = document.querySelectorAll(".operador");
const botonBorrar = document.getElementById("borrar");
const botonBorrarTodo = document.getElementById("borrarTodo");
const botonIgual = document.getElementById("igual");

const display = new Display(displayValorAnterior, displayValorActual);

botonesNumeros.forEach(boton => {
    boton.addEventListener("click", () => {
        display.agregarNumero(boton.innerHTML);
    });
});

botonesOperadores.forEach(boton => {
    boton.addEventListener("click", () => {
        display.realizarOperacion(boton.innerHTML);
    });
});

botonBorrar.addEventListener("click", () => {
    display.borrar();
});

botonBorrarTodo.addEventListener("click", () => {
    display.borrarTodo();
})

botonIgual.addEventListener("click", () => {
    display.obtenerResultado();
})
