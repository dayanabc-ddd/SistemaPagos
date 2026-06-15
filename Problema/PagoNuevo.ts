/**
 * Clase moderna que procesa pagos con tarjeta.
 * Tiene el método esperado: procesarPago().
 */
export class PagoNuevo {
  procesarPago(monto: number): void {
    console.log(`Procesando pago moderno de $${monto} con tarjeta...`);
  }
}
