class Display {
    constructor(displayValorAnterior, displayValorActual) {
        this.displayValorAnterior = displayValorAnterior;
        this.displayValorActual = displayValorActual;
        this.calculadora = new Operaciones();
        this.valorActual = "";
        this.valorAnterior = "";
        this.operacion = "";
        this.resultado = "";
    }

    agregarNumero(numero) {
        if (numero === "." && this.valorActual.includes(".")) return
        this.valorActual = this.valorActual.toString() + numero.toString();
        this.imprimirValores();
    }

    borrar() {
        this.valorActual = this.valorActual.toString().slice(0, -1);
        this.imprimirValores();
    }

    borrarTodo() {
        this.valorActual = "";
        this.valorAnterior = "";
        this.imprimirValores();
    }

    realizarOperacion(op) {
        this.operacion = op;
        this.valorAnterior = this.valorActual;
        this.valorActual = "";
        this.imprimirValores();
    }

    obtenerResultado() {
        switch (this.operacion) {
            case "+":
                this.resultado = this.calculadora.sumar(parseInt(this.valorAnterior), parseInt(this.valorActual));
                break;
            case "-":
                this.resultado = this.calculadora.restar(parseInt(this.valorAnterior), parseInt(this.valorActual));
                break;
            case "*":
                this.resultado = this.calculadora.multiplicar(parseInt(this.valorAnterior), parseInt(this.valorActual));
                break;
            case "/":
                this.resultado = this.calculadora.dividir(parseInt(this.valorAnterior), parseInt(this.valorActual));
                break;
            default:
                return;
        }
        this.valorAnterior = "";
        this.valorActual = this.resultado;
        this.imprimirValores();
    }

    imprimirValores() {
        this.displayValorActual.textContent = this.valorActual;
        this.displayValorAnterior.textContent = this.valorAnterior;
    }

}

dmssa