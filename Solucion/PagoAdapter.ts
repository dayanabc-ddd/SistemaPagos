import { IPago } from "./IPago";
import { PagoAntiguo } from "./PagoAntiguo";

/**
 * Adapter que traduce la interfaz del sistema antiguo a la interfaz moderna.
 * Implementa IPago y convierte la llamada procesarPago() en procesarPagoAntiguo().
 */
export class PagoAdapter implements IPago {
  private pagoAntiguo: PagoAntiguo;

  constructor(pagoAntiguo: PagoAntiguo) {
    this.pagoAntiguo = pagoAntiguo;
  }

  procesarPago(monto: number): void {
    console.log("Usando Adapter para traducir el pago...");
    this.pagoAntiguo.procesarPagoAntiguo(monto);
  }
}
