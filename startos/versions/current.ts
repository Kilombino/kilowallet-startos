import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.13.1:0',
  releaseNotes: {
    en_US:
      'ROBLO: the order search is always on screen, a Search tab in the bottom bar on wide screens and a search button next to the notifications on phones, on every page; the top bar stays above a page taller than the screen, so its buttons are never covered. Kilowallet 1.7.2 inside, Roblosats client v0.9.17-kw10 (server 0.13.1).',
    es_ES:
      'ROBLO: el buscador de órdenes está siempre a la vista, una pestaña Buscar en la barra de abajo en pantallas anchas y un botón de búsqueda junto a las notificaciones en móviles, en todas las páginas; la barra de arriba queda por encima de una página más alta que la pantalla, así que sus botones nunca quedan tapados. Dentro va Kilowallet 1.7.2, cliente Roblosats v0.9.17-kw10 (servidor 0.13.1).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
