import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.12.0:0',
  releaseNotes: {
    en_US:
      "🤖 ROBLO: Roblosats inside the wallet, as Kilowallet 1.7.0's ROBLO tab. Make and take orders, chat and handle disputes; on-chain bonds and deposits are paid from this wallet (the coordinator's address and amount fixed, your password asked) and your payout, refund and bond-return addresses come from it. Roblosats always goes through Tor here, with a circuit per robot. This server has no Lightning node: Lightning bonds and escrows are paid from another wallet (the invoice and its QR are shown) and the payout invoice is pasted. Your robots are kept encrypted on this server, opened only by your wallet's password; keep your Garage Key as well. Roblosats client v0.9.17-kw8 (server 0.12.0).",
    es_ES:
      '🤖 ROBLO: Roblosats dentro del monedero, como la pestaña ROBLO de Kilowallet 1.7.0. Crea y toma órdenes, chatea y gestiona disputas; las fianzas y depósitos on-chain se pagan desde este monedero (la dirección y el importe del coordinador, fijos; se pide tu contraseña) y tus direcciones de cobro, devolución y retorno de fianza salen de él. Aquí Roblosats va siempre por Tor, con un circuito por robot. Este servidor no tiene nodo Lightning: las fianzas y depósitos Lightning se pagan desde otro monedero (se muestra la factura y su QR) y la factura de cobro se pega. Tus robots se guardan cifrados en este servidor y solo los abre la contraseña del monedero; guarda también tu Garage Key. Cliente Roblosats v0.9.17-kw8 (servidor 0.12.0).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
