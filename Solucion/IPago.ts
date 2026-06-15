/**
 * Interfaz común que define el contrato de pagos.
 * Todos los sistemas de pago deben implementar este método.
 */
export interface IPago {
  procesarPago(monto: number): void;
}
