# Kilowallet

Kilowallet is the Bitcoin BLAKE2b (BTC) wallet of the Kilowallet Android app, on your own server and
your own node.

## First steps

1. Install a BLAKE2b node: **Bitcoin Knots (BLAKE2b) Companion** or **Bitcoin** (bitcoind: Bitcoin
   Knots on the BLAKE2b chain). Its wallet feature must be on (the default). If both are installed,
   the action *Choose BLAKE2b node* picks one.
   **A pruned node is fine** — Kilowallet needs no transaction index (txindex). With a small disk,
   install **Bitcoin** and turn on its pruning (Bitcoin › Actions › Config › Other › *Pruning*, 550
   MiB or more; keep *Wallet › Enable* on), then choose **Bitcoin (bitcoind)** in *Choose BLAKE2b
   node*. Only Ark's own chain source needs txindex, and it can use mempool.kilombino.com instead.
2. Open Kilowallet's web interface. On your phone, use your browser's *Add to home screen* to get it as an app.
3. Start with one wallet: create a new one with **NEW (DICE)** (roll a real die 50 times for 12 words, or 99 for 24, and
   write the words down), restore one from its words, or watch one by its extended public key
   (xpub / ypub / zpub), or import your Jam (JoinMarket) wallet. Then choose the password that opens
   it on this server. Add the others later from the switch at the top (see *Three wallets*). The page looks and
   works like the Kilowallet Android app; its language is chosen in settings (⚙).

## Three wallets

- As in the app, the switch at the top holds up to three wallets, under the same password:
  **🔥 HOT** (its words on this server; it signs), **👁 WATCH** (an extended public key; it sends by
  exporting a PSBT) and **🫙 JM**, your Jam (JoinMarket) wallet, read-only. Tap one not set up yet to
  add it (adding asks for your password). The one on screen says its name; the others, their emoji.
- **🫙 JM**: in Jam, *Settings › View in Kilowallet (read-only)*, and paste the line
  (`kilowallet-jm:v1:…`) or scan its QR code. Pick ALL JARS or one of the five (Apricot … Elderberry)
  and see its ACTIVITY, COINS, MINED and ADDRESSES, as in the other wallets; below, 5 JARS (each jar's
  balance), EARNINGS (what it **earned as a maker**, from its own transactions) and BONDS (your
  **fidelity bonds**: amount, unlock date, value now and until when it counts).
  A bond alert arrives 7 days before it unlocks, when it unlocks and when it no longer counts, as a
  StartOS notification (and through your Telegram bot if you set one). It has no keys: spending
  stays in Jam. Created a new bond? Export again from Jam and use *IMPORT AGAIN FROM JAM* (⚙).
- Each wallet has its own watch-only wallet in the node. Forgetting one (⚙ of that wallet) leaves the
  others, the password and your Roblosats robots as they are.
- Updating from a version before 0.13.0 keeps your wallet exactly as it was: a hot wallet stays HOT;
  a watch-only wallet becomes WATCH (the same node wallet and history).

## How it works

- Your node gets a **watch-only** wallet named `kilowallet-…`: only the public key, no private
  keys. It tracks your history, the mempool and your balance. A pruned node works too (no txindex
  needed). On a pruned node, a wallet you restore or watch also gets the coins it received before the
  node's oldest kept block, found in the node's UTXO set: they count and can be spent, but their
  movements can't be listed (those blocks are gone).
- Mined coins still maturing are not in the balance and cannot be sent yet: they show apart under
  it (**Maturing (mined)**), each with the block it unlocks at and an estimated date.
- A hot wallet's words are encrypted with your password on this server, and the password is asked
  again before every send. **There is no way to recover the password**: keep your words safe.
- A restored wallet: the node looks back from the oldest coin it still holds (or from the date you
  give). Older movements need an unpruned node and a rescan (in settings).
- A watch-only wallet sends by exporting a PSBT, signing it elsewhere (for example in Bitcoin
  Knots) and bringing it back. Only BLAKE2b unified (0x21) signatures are accepted.

## Coinjoin

- The **COINJOIN** tab is Kilojoin, built in: there is no separate Kilojoin app to install. It mixes your
  coins with other people's in the same pools as the Kilowallet app, over several relays at once
  (relay.kilombino.com, the community's Kilojoin Relays and any you add, such as your own Kilojoin
  Relay). It is off until you turn it on there.
- Only a hot wallet can join. A pool is native SegWit (bc1q) or Taproot (bc1p), and takes coins of its
  type only: the wallet has both accounts (the Taproot one is set up at the first unlock after 0.3.0).
  You can bring several coins if the pool allows it, and make the perfect (exact) coin first: once it
  has one confirmation, it joins the pool (or opens the one you were setting up) by itself.
  Opening or joining asks for your password once; the server checks your mixed output, your change and
  your fee before signing.
- Keep Kilowallet running until the round is sent: the server keeps it going with the page closed.
  Pool events show up as StartOS notifications, and through your own Telegram bot if you set one.
- *Sign on its own* (on by default) accepts closing and signs by itself, so the password you gave when
  opening or joining is the only one. The keys of that round's coins stay in the server's memory until
  the round ends, also after you lock the wallet; if the service restarts, unlock it once to sign.
  A round closed with fewer people than the pool's minimum is never signed.
- *Asynchronous rounds (Kilojoin v6)*, when opening a pool, are for people who answer hours apart: up
  to an hour to answer, 30 minutes for the outputs and two hours to sign, with an end time no round
  goes past, and nobody is left out without being asked again. As the pool's creator, this server runs
  the round, so keep it running until the round is done. Once you signed (in any pool), your coins stay
  held until the round's transaction confirms 6 blocks deep or one of its coins is spent elsewhere 6
  blocks deep. Only wallets that know
  Kilojoin v6 (Kilowallet 1.5.0, Kilojoin 0.10.0 or newer) see these pools.
- **RELEASE MY COIN.** If a round you signed got stuck (its time to sign ended without every
  signature), an hour later its card offers RELEASE MY COIN: SEND opens with that round's coins
  ticked, all of them going to a new address of your own of the pool's type, with the fee you pick
  (it can be sped up later). That spend means the round can never go out. Nobody else's coins are
  touched.
- **A coin stuck in a pool.** COINS and SEND's coin control show such a coin with "Coin stuck in a
  pool — spend it to unlock it" ("available after HH:MM" during that hour). SPEND IT asks once and
  opens SEND with that coin ticked, for any payment. As soon as a spend of the coin is seen (the
  mempool is enough) the round leaves the COINJOIN tab; if that spend vanishes, it shows again.

## Ark

- The **ARK** tab gives you Ark through the Paperclip Ark server (ark.paperclippool.xyz): fast, cheap
  payments to Ark addresses and to Lightning, without channels. It is off until you activate it
  there, after reading its warnings. Only a hot wallet can use it.
- **Same words as your wallet.** Activating asks for your password and uses your wallet's words, so
  one set of words backs up both. If those words already had Ark coins (in the Kilowallet app, for
  example), the Ark server hands them back; their history does not come back. Do not run the same
  words in Ark in two places at once.
- **Chain source.** The Ark engine reads the chain from your node over RPC. That needs the node's
  transaction index (**txindex**) and a synced node; the tab tells you if something is missing. You
  can choose mempool.kilombino.com instead, as the phone app does.
- **Receive**: an Ark address, a Lightning invoice (the receive cost is shown before; about
  4 100 sats, so ask for at least about 5 500), a reusable BOLT12 offer, or a **deposit** address
  for plain on-chain BTC that you then **MOVE INTO ARK** (at least 20 000 sats, 3 confirmations).
- **Send** to an Ark address, a Lightning invoice or offer, or a Bitcoin (BLAKE2b) address (a withdrawal). The
  exact cost is shown first and your password is asked again. Every Ark payment pre-pays recovery
  reserves for the coins it uses, which can be a big share of a small payment.
- **Coins expire after about 30 days** (4 320 blocks). The Ark engine renews them by itself while
  Kilowallet runs. It needs your words to run, so **after a restart of Kilowallet or of the server,
  open Kilowallet and unlock it**: until then Ark is stopped, and a notification reminds you,
  more often when a coin is close to expiry. Locking the page does not stop it.
- **Backups**: StartOS backups of Kilowallet include the Ark folder. With the words alone the Ark
  server gives your coins back; only the backup lets you leave Ark on your own (the **emergency
  exit**) if the server ever disappears. Make a backup after each movement or renewal. Restoring an
  old backup brings back coins already spent; the tab then leaves them out of your balance.
- Ark events (payments in and out, moves into Ark, renewals, withdrawals, coins close to expiry,
  the engine not running) show up as StartOS notifications, and through your own Telegram bot if
  you set one (COINJOIN tab → Telegram alerts).

## ROBLO (Roblosats)

- **🤖 ROBLO**, next to your wallet at the top, opens Roblosats inside Kilowallet, as in the app: robots,
  offers, orders, chat and disputes. It always goes through Tor (StartOS's), with a circuit per
  robot; Roblosats' Clearnet mode is not used here.
- On-chain bonds and deposits: **Pay with Kilowallet** opens a sheet with the coordinator's address
  and amount fixed, always paid from your **hot** wallet (whichever wallet is on screen); you choose
  the fee and give your password. **Use a Kilowallet address** gives your payout, refund or
  bond-return address from the wallet on screen (hot or watch-only; under JM, the hot one).
- This server has no Lightning node: a Lightning bond or escrow is paid from another wallet (the
  invoice and its QR code are shown), and for a Lightning payout you paste an invoice from another
  wallet.
- Your robots and Garage Key are kept on this server, encrypted, opened only by your wallet's
  password (they are in StartOS backups). Keep your Garage Key too: forgetting the wallet deletes them.
- A Lightning bond or escrow stays locked in the wallet that paid it until the trade ends: keep that
  wallet online. One ROBLO tab at a time (opening it in another closes the first).

## Updates

New versions arrive through the Kilombino store (registry.kilombino.com) and StartOS offers them in
its Updates tab.
