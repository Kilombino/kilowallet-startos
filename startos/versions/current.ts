import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.16.2:0',
  releaseNotes: {
    en_US:
      'ROBLO with the Roblosats client v0.9.19, as in Kilowallet 1.8.7: the Nostr relays are watched (a relay that stops answering is replaced, a chip shows the ones in use); the order book no longer drops open orders; a robot can be used again after recovering its key; taking an order with a robot you already used shows the order’s description first; in API mode the chat refreshes by itself. The map works as before (OpenStreetMap’s tiles stay off: they would be fetched outside Kilowallet’s Tor). Kilowallet 1.8.7 inside (server 0.16.2).',
    es_ES:
      'ROBLO con el cliente de Roblosats v0.9.19, como en Kilowallet 1.8.7: vigila los relays de Nostr (si uno deja de responder lo cambia, y un indicador muestra los que usa); el libro de órdenes ya no pierde órdenes abiertas; se puede volver a usar un robot después de recuperar su clave; al tomar una orden con un robot ya usado se ve antes su descripción; en modo API el chat se actualiza solo. El mapa sigue como antes (las teselas de OpenStreetMap siguen apagadas: irían fuera del Tor de Kilowallet). Dentro va Kilowallet 1.8.7 (servidor 0.16.2).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
