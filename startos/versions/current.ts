import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.13.0:0',
  releaseNotes: {
    en_US:
      "Three wallets at once, as the app: 🔥 HOT, 👁 WATCH and 🫙 JM (your Jam/JoinMarket wallet, read-only) under the same password, with a switch at the top; add the missing ones from there. JM shows the five jars and their coins, the movements of the jars you open, what it earned as a maker and your fidelity bonds (state, unlock date, value), with alerts 7 days before a bond unlocks, when it unlocks and when it no longer counts. A wallet from an earlier version stays as it was (a watch-only one becomes WATCH). ROBLO pays from the hot wallet; its addresses come from the wallet on screen. Pruned nodes: no txindex needed, and a restored or watched wallet now also finds coins older than the node's kept blocks; the node choice explains how to use Bitcoin (bitcoind) pruned on a small disk (server 0.13.0).",
    es_ES:
      'Tres wallets a la vez, como la app: 🔥 CALIENTE, 👁 LECTURA y 🫙 JM (tu wallet de Jam/JoinMarket, en solo lectura) con la misma contraseña y un selector arriba; añade las que falten desde ahí. JM muestra los cinco botes y sus monedas, los movimientos de los botes que abras, lo que ganó como maker y tus fidelity bonds (estado, fecha de desbloqueo, valor), con avisos 7 días antes de que un bond se desbloquee, cuando se desbloquea y cuando deja de contar. La wallet de una versión anterior sigue como estaba (una de solo vigilancia pasa a LECTURA). ROBLO paga desde la caliente y sus direcciones salen de la wallet en pantalla. Nodos podados: no hace falta txindex, y una wallet restaurada o vigilada encuentra también las monedas más antiguas que los bloques que guarda el nodo; la elección del nodo explica cómo usar Bitcoin (bitcoind) podado en un disco pequeño (servidor 0.13.0).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
