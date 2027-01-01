import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.16.6:0',
  releaseNotes: {
    en_US:
      'Kilowallet 1.8.11 inside (server 0.16.6): ROBLO with the Roblosats client v0.9.23 (Lightning or on-chain at a glance on every order; the agreed amount of a 丰 sat order paid in Spamcoin stays fixed during the trade).',
    es_ES:
      'Dentro va Kilowallet 1.8.11 (servidor 0.16.6): ROBLO con el cliente de Roblosats v0.9.23 (Lightning u on-chain de un vistazo en cada orden; la cantidad acordada de una orden 丰 sat pagada en Spamcoin queda fija durante el intercambio).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
