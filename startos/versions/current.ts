import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.16.0:0',
  releaseNotes: {
    en_US:
      "RELEASE MY COIN replaces FREE MY COIN: an hour after a Kilojoin round you signed got stuck (its time to sign ended without every signature), its card sends that round's coins to a new address of your own of the pool's type, in a transaction of their own with the fee you pick (replaceable). The round then can never go out: the card shows \"releasing N/6\" and it ends at 6 confirmations. Nobody else's coins are touched, and coin control lists held coins apart with a warning. The JM (Jam) wallet gets the app's tabs: ALL JARS or one jar with ACTIVITY, COINS, MINED and ADDRESSES, and below 5 JARS, EARNINGS and BONDS. RECEIVE says to send only Bitcoin BLAKE2b (BTC) there. Kilowallet 1.8.0 inside (server 0.16.0).",
    es_ES:
      'LIBERAR MI MONEDA sustituye al botón anterior, que solo dejaba de apartar la moneda: una hora después de que se atasque una ronda de Kilojoin que firmaste (se acabó el tiempo para firmar sin todas las firmas), su tarjeta envía las monedas de esa ronda a una dirección nueva tuya del tipo del pool, en una transacción propia con la comisión que elijas (reemplazable). Así la ronda ya nunca puede salir, y desaparece de la pestaña de pools en cuanto se ve ese gasto. No se toca ninguna moneda de los demás. O gasta la moneda atascada desde MONEDAS o el control de monedas («Moneda atascada en un pool — gástala para desbloquearla»): GASTARLA abre ENVIAR con ella marcada, y la ronda sale de la pestaña de pools en cuanto se ve ese gasto. El monedero JM (Jam) estrena las pestañas de la app: TODOS LOS BOTES o un bote con ACTIVIDAD, MONEDAS, MINADO y DIRECCIONES, y abajo 5 BOTES, GANANCIAS y BONDS. RECIBIR avisa de que solo se envíe Bitcoin BLAKE2b (BTC). Dentro va Kilowallet 1.8.1 (servidor 0.16.0).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
