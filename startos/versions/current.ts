import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.14.0:0',
  releaseNotes: {
    en_US:
      "A new look, as in Kilowallet 1.7.7: navy cards, pill buttons, section titles with a coloured bar, and each movement and coin as its own small card (↙ in, ↗ out). A bar at the bottom: HOT (or WATCH) · Pools · Ark · Settings. Every dialog in the same card style. A celebration with a chime when a payment of yours goes out (on-chain, signed elsewhere, JoinBlaket, Ark), and payment sounds you can turn off in Settings. PAY THROUGH JOINBLAKET with MAX now sends everything, with no change: the exact amount is set from the makers' real fees. Kilowallet 1.7.7 inside (server 0.14.0).",
    es_ES:
      'Un diseño nuevo, como en Kilowallet 1.7.7: tarjetas azul marino, botones en píldora, títulos de sección con una barrita de color, y cada movimiento y cada moneda en su propia tarjeta (↙ entra, ↗ sale). Una barra abajo: HOT (o WATCH) · Pools · Ark · Ajustes. Todos los diálogos con el mismo estilo. Una celebración con sonido cuando sale un pago tuyo (on-chain, firmado en otro sitio, JoinBlaket, Ark), y sonidos de pago que puedes quitar en Ajustes. PAGAR CON JOINBLAKET con MÁX ahora lo envía todo, sin cambio: la cantidad exacta sale de las comisiones reales de los makers. Dentro va Kilowallet 1.7.7 (servidor 0.14.0).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
