import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.13.3:0',
  releaseNotes: {
    en_US:
      'Four tabs under RECEIVE and SEND, as in Kilowallet 1.7.5: ACTIVITY (your movements), COINS (every coin with its address and confirmations), MINED (mined rewards still maturing: n of M confirmations, the exact share, a bar that always shows what is still to go, and when each can be spent; nearest or farthest first) and ADDRESSES (every address in derivation order, used or not, with its balance, then unused ones to receive on). ACTIVITY, COINS and MINED show their count. The note on maturing mined rewards and the unconfirmed line follow the sats/BTC switch. Kilowallet 1.7.5 inside (server 0.13.3).',
    es_ES:
      'Cuatro pestañas bajo RECIBIR y ENVIAR, como en Kilowallet 1.7.5: ACTIVIDAD (tus movimientos), MONEDAS (cada moneda con su dirección y confirmaciones), MINADO (recompensas de minería que aún maduran: n de M confirmaciones, el porcentaje exacto, una barra que siempre muestra lo que falta y cuándo se podrá gastar cada una; las más cercanas o las más lejanas primero) y DIRECCIONES (todas las direcciones en orden de derivación, usadas o no, con su saldo, y al final direcciones sin usar para recibir). ACTIVIDAD, MONEDAS y MINADO muestran su recuento. La nota de recompensas que maduran y la línea de sin confirmar siguen el botón sats/BTC. Dentro va Kilowallet 1.7.5 (servidor 0.13.3).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
