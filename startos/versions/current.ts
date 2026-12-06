import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.11.3:0',
  releaseNotes: {
    en_US:
      "As Kilowallet 1.7.0: the balance reads in sats (exact, the default) or in BTC, with a sats/BTC switch next to it and the other unit underneath, on the BTC and Ark cards; the choice is kept in your browser. Built on Kilowallet 1.7.0's shared code (server 0.11.3).",
    es_ES:
      'Como Kilowallet 1.7.0: el saldo se lee en sats (exactos, por defecto) o en BTC, con un selector sats/BTC al lado y la otra unidad debajo, en las tarjetas de BTC y Ark; la elección se guarda en tu navegador. Hecho sobre el código común de Kilowallet 1.7.0 (servidor 0.11.3).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
