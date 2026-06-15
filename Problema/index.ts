import { PagoNuevo } from "./PagoNuevo";
import { PagoAntiguo } from "./PagoAntiguo";

/**
 * Demostración del PROBLEMA:
 * El sistema moderno y el antiguo tienen interfaces incompatibles.
 */
console.log("=== Problema: Interfaces incompatibles en sistemas de pago ===");

const pagoModerno = new PagoNuevo();
pagoModerno.procesarPago(50);

// ❌ El cliente espera procesarPago(), pero PagoAntiguo no lo tiene
const pagoAntiguo = new PagoAntiguo();
// pagoAntiguo.procesarPago(100); // Esto falla porque el método no existe
