import { PI, IVA, DESCUENTO, DIAS_SEMANA } from './constantes.js';
import {
  sumar,
  restar,
  multiplicar,
  areaCirculo,
  calcularTotal,
  aplicarImpuestos,
  aplicarDescuento,
  aplicarDescuentoPorRol
} from './operaciones-matematicas.js';
import { ROLES } from './usuariosConstantes.js';
import { crearUsuario, esAdmin } from './usuarios.js';

// Ejercicio 1
console.log('Área de círculo con radio 5:', areaCirculo(5));
console.log('Precio con IVA de producto que cuesta 100:', 100 * (1 + IVA));
console.log('Tercer día de la semana:', DIAS_SEMANA[2]);

// Ejercicio 2
console.log('Suma 5 + 3:', sumar(5, 3));
console.log('Resta 10 - 4:', restar(10, 4));
console.log('Multiplicación 6 * 7:', multiplicar(6, 7));
console.log('Área de círculo con radio 10:', areaCirculo(10));

// Ejercicio 3
const precioUnitario = 100;
const cantidad = 3;
const subtotal = calcularTotal(precioUnitario, cantidad);
const conImpuestos = aplicarImpuestos(subtotal);
const conDescuento = aplicarDescuento(conImpuestos);
console.log('Subtotal:', subtotal);
console.log('Con impuestos:', conImpuestos);
console.log('Con descuento:', conDescuento);

// Ejercicio 4
const usuario1 = crearUsuario('Pedro', ROLES.ADMIN);
const usuario2 = crearUsuario('Carlos', ROLES.CLIENTE);
console.log('Usuario 1:', usuario1);
console.log('Usuario 2:', usuario2);

// Ejercicio 5
const adminSubtotal = calcularTotal(25, 4);
const adminConImpuestos = aplicarImpuestos(adminSubtotal);
const adminFinal = aplicarDescuentoPorRol(adminConImpuestos, usuario1);

console.log('\nCompra Admin:');
console.log('Subtotal:', adminSubtotal);
console.log('Con impuestos:', adminConImpuestos);
console.log('Con descuento por rol:', adminFinal);

const clienteSubtotal = calcularTotal(50, 3);
const clienteConImpuestos = aplicarImpuestos(clienteSubtotal);
const clienteFinal = aplicarDescuentoPorRol(clienteConImpuestos, usuario2);

console.log('\nCompra Cliente:');
console.log('Subtotal:', clienteSubtotal);
console.log('Con impuestos:', clienteConImpuestos);
console.log('Con descuento por rol:', clienteFinal);
