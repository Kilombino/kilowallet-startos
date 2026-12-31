import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.16.4:0',
  releaseNotes: {
    en_US:
      'Kilowallet 1.8.9 inside (server 0.16.4): movements show where they went or came from; pools show done from the first confirmation and always show the minimum of people; ROBLO with the Roblosats client v0.9.21: a visible Collaborative cancel button, Keep trading / Accept cancellation in the alert with warnings by role, nothing offered once the payment is confirmed as sent, Options on the chat’s “…” button, one Nostr subscription per relay for every robot, the API chat decrypts each message once.',
    es_ES:
      'Dentro va Kilowallet 1.8.9 (servidor 0.16.4): los movimientos dicen de dónde vienen o adónde van; los pools salen hechos desde la primera confirmación y siempre muestran el mínimo de personas; ROBLO con el cliente de Roblosats v0.9.21: botón visible de Cancelación colaborativa, Seguir con el intercambio / Aceptar la cancelación en el aviso con advertencias según el papel, nada se ofrece una vez confirmado el pago como enviado, Opciones en el botón “…” del chat, una sola suscripción de Nostr por relay para todos los robots, el chat en modo API descifra cada mensaje una vez.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
