import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.16.8:0',
  releaseNotes: {
    en_US:
      'Kilowallet 1.8.13 inside (server 0.16.8): coin labels (in the backup file, BIP-329 export and import), one notification for money moved between your own wallets, and for Lightning: sign and verify messages with the node key, keysend payments.',
    es_ES:
      'Dentro va Kilowallet 1.8.13 (servidor 0.16.8): etiquetas de monedas (en el archivo de copia, exportar e importar BIP-329), un solo aviso al mover dinero entre tus propias carteras y, en Lightning, firmar y verificar mensajes con la clave del nodo y pagos keysend.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
