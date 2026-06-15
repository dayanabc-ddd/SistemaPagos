import { PagoNuevo } from "./PagoNuevo";
import { PagoAntiguo } from "./PagoAntiguo";
import { PagoAdapter } from "./PagoAdapter";

/**
 * Demostración del problema y la solución con Adapter.
 */
console.log("=== Problema: Interfaces incompatibles en sistemas de pago ===");

const pagoModerno = new PagoNuevo();
pagoModerno.procesarPago(50);

// ❌ El cliente espera procesarPago(), pero PagoAntiguo no lo tiene
const pagoAntiguo = new PagoAntiguo();
// pagoAntiguo.procesarPago(100); // Esto falla porque el método no existe

console.log("\n=== Solución con Adapter ===");

const pagoAdaptado = new PagoAdapter(pagoAntiguo);
pagoAdaptado.procesarPago(100);
