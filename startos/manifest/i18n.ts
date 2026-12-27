export const short = {
  en_US: 'Kilowallet, the Bitcoin BLAKE2b (BTC) wallet, on your own node',
  es_ES: 'Kilowallet, la wallet de Bitcoin BLAKE2b (BTC), en tu propio nodo',
}

export const long = {
  en_US:
    'Kilowallet on your StartOS server: the same wallet code as the Kilowallet Android app, with a web app made for the phone (install it to your home screen), reading the chain straight from your own BLAKE2b node, with no Electrum server in between. The node gets a watch-only wallet (the public key only) that tracks history, the mempool and balances; the words of a hot wallet stay encrypted with your password on this server and never enter the node. Send with coin control, speed up with RBF or CPFP, a second confirmation for a fee that looks like a slip, contacts and street mode. A watch-only wallet sends through a PSBT signed elsewhere. As in the app, it holds three wallets at once with a switch at the top: hot, watch-only and your Jam (JoinMarket) wallet read-only, with its jars, maker earnings and fidelity bond alerts. Every signature uses the unified sighash (0x21), so a spend cannot be replayed on the SHA-256 chain. Coinjoin (beta, opt-in) is Kilojoin, built in: there is no separate Kilojoin app to install. It mixes your coins in the same pools as the Kilowallet app, over several relays at once (relay.kilombino.com, the community’s Kilojoin Relays and any you add, such as your own Kilojoin Relay). Ark (beta, opt-in) goes through the Paperclip Ark server with Lightning. Both send StartOS notifications. Updates come from the Kilombino store.',
  es_ES:
    'Kilowallet en tu servidor StartOS: el mismo código de wallet que la app Kilowallet para Android, con una web hecha para el móvil (instálala en la pantalla de inicio), que lee la cadena directamente de tu propio nodo BLAKE2b, sin servidor Electrum de por medio. El nodo recibe una wallet de solo vigilancia (solo la clave pública) que lleva el historial, el mempool y los saldos; las palabras de una hot wallet se guardan cifradas con tu contraseña en este servidor y nunca entran en el nodo. Envía con control de monedas, acelera con RBF o CPFP, segunda confirmación si la comisión parece un error, contactos y street mode. Una wallet de solo vigilancia envía con un PSBT firmado aparte. Como en la app, guarda tres wallets a la vez con un selector arriba: caliente, de solo vigilancia y tu wallet de Jam (JoinMarket) en solo lectura, con sus botes, lo ganado como maker y los avisos de los fidelity bonds. Todas las firmas usan el sighash unificado (0x21), así que un gasto no se puede replayar en la cadena SHA-256. El coinjoin (beta, opcional) es Kilojoin integrado: no hace falta instalar otra app de Kilojoin. Mezcla tus monedas en los mismos pools que la app Kilowallet, por varios relays a la vez (relay.kilombino.com, los Kilojoin Relay de la comunidad y los que añadas, por ejemplo tu propio Kilojoin Relay). Ark (beta, opcional) va a través del servidor Ark de Paperclip con Lightning. Los dos avisan con notificaciones de StartOS. Las actualizaciones llegan de la tienda de Kilombino.',
}

export const nodeDescription = {
  en_US:
    'Kilowallet reads your balance and history from, and broadcasts through, your own BLAKE2b node (its wallet feature must be on). Either one works: Bitcoin Knots (BLAKE2b) Companion, or Bitcoin on the BLAKE2b chain. A pruned node is fine (no txindex needed): with a small disk, use Bitcoin with pruning on.',
  es_ES:
    'Kilowallet lee tu saldo y tu historial de tu propio nodo BLAKE2b, y emite a través de él (con su función de wallet activada). Vale cualquiera de los dos: Bitcoin Knots (BLAKE2b) Companion, o Bitcoin en la cadena BLAKE2b. Un nodo podado sirve (no hace falta txindex): con un disco pequeño, usa Bitcoin con la poda activada.',
}

export const torDescription = {
  en_US:
    'Optional, for PAY THROUGH JOINBLAKET only: JoinBlaket’s directories are onions, reached through the Tor service. Without it everything else works and JoinBlaket says Tor is not available.',
  es_ES:
    'Opcional, solo para PAGAR CON JOINBLAKET: los directorios de JoinBlaket son onions, a los que se llega por el servicio Tor. Sin él todo lo demás funciona y JoinBlaket dice que Tor no está disponible.',
}
