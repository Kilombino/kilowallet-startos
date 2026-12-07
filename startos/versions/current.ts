import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.13.2:0',
  releaseNotes: {
    en_US:
      'Coinjoin: FREE MY COIN on a round that stopped after you signed (its creator called it off, or the time to sign ended without every signature). The card says what happened, how many signatures arrived, and that your coin is safe but held; after you confirm, it stops being held and you can spend it. Nothing is sent, and the round\'s transaction only pays to your own addresses. A pool waiting for people shows its minimum instead of "closes at", and a round in a block says "Waiting for 6 confirmations". Kilowallet 1.7.4 inside (server 0.13.2).',
    es_ES:
      'Coinjoin: LIBERAR MI MONEDA en una ronda que se paró después de firmar (su creador la canceló, o se acabó el tiempo para firmar sin todas las firmas). La tarjeta dice qué pasó, cuántas firmas llegaron y que tu moneda está a salvo pero apartada; tras confirmar deja de estar apartada y puedes gastarla. No se envía nada, y la transacción de la ronda solo paga a tus propias direcciones. Un pool esperando gente muestra su mínimo en vez de "cierra a las", y una ronda ya en un bloque dice "Esperando 6 confirmaciones". Dentro va Kilowallet 1.7.4 (servidor 0.13.2).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
