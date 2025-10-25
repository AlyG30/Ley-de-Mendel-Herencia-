// 🦊 1. Clase Animal y clase hija Zorro
class Animal {
  constructor(nombre, tipo) {
    this.nombre = nombre;
    this.tipo = tipo;
  }

  describir() {
    return `${this.nombre} es un ${this.tipo}.`;
  }
}

class Zorro extends Animal {
  constructor(nombre, tipo, color) {
    super(nombre, tipo);
    this.color = color;
  }

  describir() {
    return `${super.describir()} Tiene un hermoso pelaje de color ${this.color}.`;
  }
}

// 🚗 2. Clase Vehículo y clase hija Auto
class Vehiculo {
  constructor(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
  }

  info() {
    return `${this.marca} ${this.modelo}`;
  }
}

class Auto extends Vehiculo {
  constructor(marca, modelo, tipo) {
    super(marca, modelo);
    this.tipo = tipo;
  }

  info() {
    return `Auto: ${super.info()} (${this.tipo})`;
  }
}

// 📱 3. Clase Dispositivo y clase hija Teléfono
class Dispositivo {
  constructor(nombre, marca) {
    this.nombre = nombre;
    this.marca = marca;
  }

  detalle() {
    return `${this.nombre} de la marca ${this.marca}`;
  }
}

class Telefono extends Dispositivo {
  constructor(nombre, marca, sistema) {
    super(nombre, marca);
    this.sistema = sistema;
  }

  detalle() {
    return `${super.detalle()} con sistema ${this.sistema}`;
  }
}

// 👩‍🎓 4. Clase Persona y clase hija Estudiante
class Persona {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }

  saludar() {
    return `Hola, soy ${this.nombre} y tengo ${this.edad} años.`;
  }
}

class Estudiante extends Persona {
  constructor(nombre, edad, carrera) {
    super(nombre, edad);
    this.carrera = carrera;
  }

  saludar() {
    return `${super.saludar()} Estudio ${this.carrera}.`;
  }
}

// 🍕 5. Clase Comida y clase hija Pizza
class Comida {
  constructor(nombre, tipo) {
    this.nombre = nombre;
    this.tipo = tipo;
  }

  describir() {
    return `${this.nombre} es un tipo de comida ${this.tipo}.`;
  }
}

class Pizza extends Comida {
  constructor(nombre, tipo, sabor) {
    super(nombre, tipo);
    this.sabor = sabor;
  }

  describir() {
    return `${super.describir()} Su sabor principal es ${this.sabor}.`;
  }
}

// 🧩 Crear objetos de cada clase hija
const objetos = [
  new Zorro("Zan", "mamífero", "rojo brillante"),
  new Auto("Toyota", "Corolla", "Sedán"),
  new Telefono("Galaxy S24", "Samsung", "Android"),
  new Estudiante("Abi", 18, "Ingeniería en Sistemas"),
  new Pizza("Pepperoni", "rápida", "queso y pepperoni")
];

// 🎨 Mostrar en el HTML
const container = document.getElementById("cards-container");

objetos.forEach(obj => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="title">${obj.constructor.name}</div>
    <div class="info">${
      obj.describir ? obj.describir() :
      obj.info ? obj.info() :
      obj.saludar ? obj.saludar() :
      obj.detalle()
    }</div>
  `;
  container.appendChild(card);
});
