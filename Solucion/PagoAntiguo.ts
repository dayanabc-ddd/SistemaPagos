/**
 * Clase antigua que NO cumple la interfaz IPago.
 * Representa un sistema de pago obsoleto (ej: efectivo).
 */
export class PagoAntiguo {
  procesarPagoAntiguo(valor: number): void {
    console.log(`Procesando pago antiguo de $${valor} en efectivo...`);
  }
}
