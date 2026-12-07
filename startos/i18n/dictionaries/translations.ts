import { LangDict } from './default'

export default {
  es_ES: {
    0: 'Iniciando Kilowallet',
    1: 'Nodo BLAKE2b',
    2: 'Esperando a que el nodo publique su RPC',
    3: 'no está instalado. Instálalo o elige el otro nodo con la acción Elegir nodo BLAKE2b',
    4: 'Interfaz web',
    5: 'La interfaz web está lista',
    6: 'La interfaz web no está lista',
    7: 'Notificaciones',
    8: 'Esperando a Kilowallet',
    9: 'Los avisos de coinjoin, de Ark y de los fidelity bonds aparecen como notificaciones de StartOS',
    10: 'Interfaz web',
    11: 'Tu wallet, hecha para el móvil',
    12: 'Actualiza el nodo BLAKE2b: Kilowallet necesita la 1.0.0:30 o posterior, la instalada es',
    13: 'El nodo BLAKE2b está parado',
    14: 'Automático usa Bitcoin Knots (BLAKE2b) Companion si está instalado y, si no, Bitcoin (bitcoind). Kilowallet comprueba que el nodo sigue la cadena BLAKE2b antes de usarlo. Un nodo podado sirve: Kilowallet no necesita txindex, solo la función de wallet del nodo activada. Con un disco pequeño elige Bitcoin (bitcoind), Bitcoin Knots en la cadena BLAKE2b, y pon su poda (Config › Other, Pruning, 550 MiB o más) en lugar de un nodo Companion completo.',
    15: 'Automático',
    16: 'Elegir nodo BLAKE2b',
    17: 'De qué nodo instalado lee Kilowallet la cadena',
  },
} satisfies Record<string, LangDict>
