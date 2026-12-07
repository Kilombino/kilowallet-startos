import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.13.4:0',
  releaseNotes: {
    en_US:
      'COINS groups the coins of one address again, as in Kilowallet 1.7.6: one row with the address, how many coins, their total and their confirmations; tap it to open the coins one by one. In ADDRESSES an address with several coins opens to them the same way. Kilowallet 1.7.6 inside (server 0.13.4).',
    es_ES:
      'MONEDAS vuelve a agrupar las monedas de una misma dirección, como en Kilowallet 1.7.6: una fila con la dirección, cuántas monedas, su total y sus confirmaciones; púlsala para abrir las monedas una a una. En DIRECCIONES, una dirección con varias monedas se abre igual. Dentro va Kilowallet 1.7.6 (servidor 0.13.4).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
