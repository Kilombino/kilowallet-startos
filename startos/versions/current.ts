import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.11.2:0',
  releaseNotes: {
    en_US:
      'Coins mixed by another device, such as Kilowallet on your phone in a Kilojoin round, now show as mixed here too: the server recognises them from the round’s transaction on the chain, and the send warning about mixing them with other coins takes them into account. In the movements, a send shows what went to the recipient and the network fee apart (as Kilowallet 1.6.6). JoinBlaket’s directories are onions: install the Tor service (optional dependency) to use it; everything else works without it.',
    es_ES:
      'Las monedas mezcladas por otro dispositivo, como Kilowallet en tu teléfono en una ronda de Kilojoin, ahora salen también aquí como mezcladas: el servidor las reconoce por la transacción de la ronda en la cadena, y el aviso al enviar mezclándolas con otras monedas las tiene en cuenta. En los movimientos, un envío muestra lo que llegó al destinatario y la comisión de red por separado (como Kilowallet 1.6.6). Los directorios de JoinBlaket son onions: instala el servicio Tor (dependencia opcional) para usarlo; todo lo demás funciona sin él.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
