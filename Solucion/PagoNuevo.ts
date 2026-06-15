import { IPago } from "./IPago";

/**
 * Clase moderna que implementa la interfaz IPago.
 * Representa un sistema de pago actual (ej: tarjeta).
 */
export class PagoNuevo implements IPago {
  procesarPago(monto: number): void {
    console.log(`Procesando pago moderno de $${monto} con tarjeta...`);
  }
}
