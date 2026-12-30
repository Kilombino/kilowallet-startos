import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.16.1:0',
  releaseNotes: {
    en_US:
      'Kilojoin as in Kilowallet 1.8.6: SIGN signs only the transaction the page showed, and only before its time to sign ends (anything else is refused, nothing signed); the wallet’s words and master key are wiped from memory right after each use; a mixed address handed to a pool’s creator stays reserved even if the round then ends, also when the creator’s acknowledgment came late (1.8.3 and 1.8.4). When your node does not answer, the balance card says so, with the time of its last answer: the figures shown are its last ones, and no other server is ever used instead. Kilowallet 1.8.6 inside (server 0.16.1).',
    es_ES:
      'Kilojoin como en Kilowallet 1.8.6: FIRMAR firma solo la transacción que mostró la página, y solo antes de que acabe su tiempo para firmar (cualquier otra se rechaza sin firmar nada); las palabras y la clave maestra se borran de la memoria justo después de cada uso; una dirección mezclada entregada al creador de un pool sigue reservada aunque la ronda termine después, también si su confirmación llegó tarde (1.8.3 y 1.8.4). Cuando tu nodo no responde, la tarjeta del saldo lo dice, con la hora de su última respuesta: las cifras son las últimas que dio y nunca se usa otro servidor en su lugar. Dentro va Kilowallet 1.8.6 (servidor 0.16.1).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
