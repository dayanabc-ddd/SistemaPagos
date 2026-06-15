# 💳 Sistema de Pagos con Adapter en TypeScript

## 📌 Descripción
Este proyecto implementa el **Patrón de Diseño Adapter** en TypeScript.  
El objetivo es adaptar un sistema de pagos antiguo a uno nuevo sin modificar el código existente, garantizando compatibilidad y reutilización.

---

## 📂 Estructura del proyecto
- **Problema/**
  - `PagoAntiguo.ts` → Clase del sistema de pagos antiguo.
  - `PagoNuevo.ts` → Clase del sistema de pagos moderno.
  - `index.ts` → Ejemplo de uso del sistema antiguo.
- **Solucion/**
  - `Pago.ts` → Interfaz común para pagos.
  - `PagoNuevo.ts` → Clase del sistema de pagos moderno.
  - `PagoAntiguo.ts` → Clase del sistema de pagos antiguo.
  - `PagoAdapter.ts` → Clase Adapter que conecta el sistema antiguo con el nuevo.
  - `index.ts` → Ejemplo de uso del sistema con Adapter.
- `tsconfig.json` → Configuración de TypeScript.
- `README.md` → Documentación del proyecto.

---

## 🚀 Ejecución
1. Instalar dependencias:
   