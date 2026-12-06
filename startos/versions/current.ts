import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.12.1:0',
  releaseNotes: {
    en_US:
      "PAY THROUGH JOINBLAKET now pays P2WSH (the long bc1q), Taproot (bc1p), P2SH (3…) and P2PKH (1…) addresses, as JoinMarket-NG does; such a payment output stands out among the CoinJoin's single-key bc1q outputs, so the page warns and asks before the round. Silent payments and user@domain names are still not accepted. Kilowallet 1.7.1 inside: change past the old scan window is found and a send no longer reuses a change address; the price feed switch; Roblosats client v0.9.17-kw9 (server 0.12.1).",
    es_ES:
      'PAGAR CON JOINBLAKET ya paga a direcciones P2WSH (la bc1q larga), Taproot (bc1p), P2SH (3…) y P2PKH (1…), como JoinMarket-NG; esa salida destaca entre las bc1q de una sola clave del CoinJoin, así que la página avisa y pregunta antes de la ronda. Los pagos silenciosos y los nombres usuario@dominio siguen sin aceptarse. Dentro va Kilowallet 1.7.1: el cambio más allá de la ventana de escaneo antigua se encuentra y un envío ya no reutiliza una dirección de cambio; el interruptor del precio; cliente Roblosats v0.9.17-kw9 (servidor 0.12.1).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
