import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.16.3:0',
  releaseNotes: {
    en_US:
      'ROBLO with the Roblosats client v0.9.20, as in Kilowallet 1.8.8: when your counterpart asks to cancel the trade by agreement, the alert has Accept cancellation and Keep trading (before, accepting was hidden in the chat’s “…” menu, which now says Options); once the payment is marked as sent the tab no longer asks you to accept a cancellation the coordinator would refuse; the chat of a robot no longer goes silent when several robots have open orders (one Nostr subscription per relay for all of them); in API mode each chat message is decrypted once. Kilowallet 1.8.8 inside (server 0.16.3).',
    es_ES:
      'ROBLO con el cliente de Roblosats v0.9.20, como en Kilowallet 1.8.8: cuando tu contraparte pide cancelar de mutuo acuerdo, el aviso trae Aceptar la cancelación y Seguir con el intercambio (antes aceptar estaba escondido en el menú “…” del chat, que ahora dice Opciones); con el pago ya marcado como enviado la pestaña deja de pedirte que aceptes una cancelación que el coordinador rechazaría; el chat de un robot ya no se queda mudo con varios robots con órdenes abiertas (una sola suscripción de Nostr por relay para todos); en modo API cada mensaje del chat se descifra una sola vez. Dentro va Kilowallet 1.8.8 (servidor 0.16.3).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
