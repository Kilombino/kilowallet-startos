import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.16.5:0',
  releaseNotes: {
    en_US:
      'Kilowallet 1.8.10 inside (server 0.16.5): movement chips say the destination and the way together (LIGHTNING + JB, JAM + JB, SELF + CJ…); the Lightning FUND and PAY lists use the wallet’s movement cards; opening or resizing a channel asks first (peer, amount, coins, fee, total); the funding transaction dialog’s buttons fit; ROBLO with the Roblosats client v0.9.22 (coins as icons, a 丰 sat range order shows the amount being taken), and deleting the Garage Key no longer breaks the ROBLO page: its WebSocket calls now follow the client’s protocol (one socket per connection).',
    es_ES:
      'Dentro va Kilowallet 1.8.10 (servidor 0.16.5): los chips de los movimientos dicen a la vez adónde y cómo (LIGHTNING + JB, JAM + JB, PROPIO + CJ…); las listas FUND y PAY de Lightning usan las tarjetas de movimientos del monedero; abrir o redimensionar un canal pide confirmación (nodo, cantidad, monedas, comisión, total); los botones del diálogo de la transacción de apertura caben; ROBLO con el cliente de Roblosats v0.9.22 (monedas como iconos, una orden 丰 sat con rango muestra la cantidad que tomas) y borrar la Garage Key ya no rompe la página de ROBLO: sus WebSockets siguen el protocolo del cliente (uno por conexión).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
