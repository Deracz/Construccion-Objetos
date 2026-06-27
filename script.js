function Libro(titulo, autor) {
    this.titulo = titulo;
    this.autor = autor;
    this.prestado = false;

    this.prestar = function () {
        if (!this.prestado) {
            this.prestado = true;
            console.log(`El libro "${this.titulo}" ha sido prestado.`);
        } else {
            console.log(`Error: "${this.titulo}" ya está prestado.`);
        }
    };
}

const libro1 = new Libro("Cien años de soledad", "Gabriel García Márquez");
libro1.prestar();
libro1.prestar();

function ListaCompras() {
    this.productos = [];

    this.agregar = function (producto) {
        this.productos.push(producto);
    };

    this.mostrar = function () {
        console.log("Lista de compras:");
        for (let i = 0; i < this.productos.length; i++) {
            console.log(`${i + 1}. ${this.productos[i]}`);
        }
    };
}

const lista = new ListaCompras();
lista.agregar("Manzanas");
lista.agregar("Pan");
lista.agregar("Leche");
lista.mostrar();

function Reproductor() {
    this.estado = "detenido";

    this.play = function () {
        if (this.estado === "detenido" || this.estado === "pausado") {
            this.estado = "reproduciendo";
            console.log("Reproduciendo música...");
        } else {
            console.log("Ya se está reproduciendo música.");
        }
    };

    this.pausar = function () {
        if (this.estado === "reproduciendo") {
            this.estado = "pausado";
            console.log("Música pausada.");
        } else {
            console.log("No hay música reproduciéndose.");
        }
    };

    this.detener = function () {
        this.estado = "detenido";
        console.log("Música detenida.");
    };
}

const reproductor = new Reproductor();
reproductor.play();
reproductor.pausar();
reproductor.detener();

function Carrito() {
    this.productos = [];
    this.total = 0;

    this.agregarProducto = function (nombre, precio) {
        this.productos.push({ nombre, precio });
        this.total += precio;
    };

    this.calcularDescuento = function () {
        let totalFinal = this.total;

        if (this.total > 100) {
            totalFinal = this.total * 0.90;
            console.log(`Se aplicó 10% de descuento. Total final: $${totalFinal}`);
        } else if (this.total > 50) {
            totalFinal = this.total * 0.95;
            console.log(`Se aplicó 5% de descuento. Total final: $${totalFinal}`);
        } else {
            console.log(`Sin descuento. Total: $${totalFinal}`);
        }
    };
}

const carrito = new Carrito();
carrito.agregarProducto("Teclado", 40);
carrito.agregarProducto("Mouse", 30);
carrito.agregarProducto("Monitor", 60);
carrito.calcularDescuento();