import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.16.7:0',
  releaseNotes: {
    en_US:
      'Kilowallet 1.8.12 inside (server 0.16.7): ROBLO with the Roblosats client v0.9.24 (on a phone with a short screen, the ORDER / CONTRACT tabs of an order stay below the top bar); clearer movement chips.',
    es_ES:
      'Dentro va Kilowallet 1.8.12 (servidor 0.16.7): ROBLO con el cliente de Roblosats v0.9.24 (en un móvil de pantalla baja, las pestañas ORDEN / CONTRATO de la orden quedan por debajo de la barra superior); etiquetas de movimientos más claras.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
