import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.15.1:0',
  releaseNotes: {
    en_US:
      'The ADDRESSES tab now shows an address as used only when a transaction that still stands paid it, as an Electrum wallet (and Kilowallet on Android) sees it. Change addresses set aside for Kilojoin pools, JoinBlaket payments or sends that never went out no longer show as "used · empty now", and payments that never happened (a failed Kilojoin round, a send replaced by RBF, a transaction dropped or abandoned) no longer count. A spent Kilojoin output to your own address now shows as used, and after a restore the next receive address is always past every address one of your transactions paid. Balances, coins and the addresses being watched were never affected. Kilowallet 1.7.8 inside (server 0.15.1).',
    es_ES:
      'La pestaña DIRECCIONES ya solo marca una dirección como usada cuando le ha pagado una transacción que sigue en pie, igual que la ve una cartera Electrum (y Kilowallet en Android). Las direcciones de cambio apartadas para pools Kilojoin, pagos JoinBlaket o envíos que nunca salieron ya no salen como «usada · vacía ahora», y los pagos que no llegaron a producirse (una ronda Kilojoin fallida, un envío sustituido por RBF, una transacción descartada o abandonada) ya no cuentan. Una salida de Kilojoin a tu propia dirección, una vez gastada, ya sale como usada, y tras restaurar la siguiente dirección para recibir queda siempre por delante de todas las que pagó alguna de tus transacciones. Los saldos, las monedas y las direcciones vigiladas nunca se vieron afectados. Dentro va Kilowallet 1.7.8 (servidor 0.15.1).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
