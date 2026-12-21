import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.15.0:0',
  releaseNotes: {
    en_US:
      'Kilojoin over several relays, as in Kilowallet 1.7.8: in Settings, add your own relays (wss://, or a .onion reached through Tor), put them in order (the first is the preferred one), check each one, remove them, or go back to the two defaults (relay.kilombino.com and the community .onion relay). Every pool and round message goes to all of them, and new pools are always announced on relay.kilombino.com as well, so older wallets still see them. On a wide screen the page now uses the whole width, with open pools and rounds side by side. Kilowallet 1.7.8 inside (server 0.15.0).',
    es_ES:
      'Kilojoin por varios relays, como en Kilowallet 1.7.8: en Ajustes puedes añadir tus propios relays (wss://, o un .onion por Tor), ordenarlos (el primero es el preferido), comprobar cada uno, quitarlos o volver a los dos de siempre (relay.kilombino.com y el relay .onion de la comunidad). Cada pool y cada mensaje de ronda va a todos, y los pools nuevos se anuncian siempre también en relay.kilombino.com, así que las carteras antiguas los siguen viendo. En una pantalla ancha la página usa ya todo el ancho, con los pools abiertos y las rondas lado a lado. Dentro va Kilowallet 1.7.8 (servidor 0.15.0).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
