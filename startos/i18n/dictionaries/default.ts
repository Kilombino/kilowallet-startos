export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  'Starting Kilowallet': 0,
  'BLAKE2b node': 1,
  'Waiting for the node to publish its RPC': 2,
  'not installed. Install it, or pick the other node with the action Choose BLAKE2b node': 3,
  'Web Interface': 4,
  'The web interface is ready': 5,
  'The web interface is not ready': 6,
  Notifications: 7,
  'Waiting for Kilowallet': 8,
  'Coinjoin, Ark and fidelity bond events show up as StartOS notifications': 9,
  'Update the BLAKE2b node: Kilowallet needs 1.0.0:30 or later, installed is': 12,
  'The BLAKE2b node is stopped': 13,

  // actions/chooseNode.ts
  "Automatic uses Bitcoin Knots (BLAKE2b) Companion if it is installed, otherwise Bitcoin (bitcoind). Kilowallet checks that the node follows the BLAKE2b chain before using it. A pruned node is fine: Kilowallet needs no txindex, only the node's wallet feature on. With a small disk pick Bitcoin (bitcoind), Bitcoin Knots on the BLAKE2b chain, and set its Pruning (Config › Other, 550 MiB or more) instead of a full Companion node.": 14,
  Automatic: 15,
  'Choose BLAKE2b node': 16,
  'Which installed node Kilowallet reads the chain from': 17,

  // interfaces.ts
  'Web UI': 10,
  'Your wallet, made for the phone': 11,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
