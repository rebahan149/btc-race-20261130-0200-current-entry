// CURRENT — entry point: one trader, handed to the kit's bars-replay shim.
//
// The shim owns the wire (stdin/stdout) and the account state; this file
// only connects the trader to it. Diagnostics, if any, go to stderr —
// stdout carries replies only.

import { runBars } from './vendor/makefun-bars.ts';
import { Arus } from './strategy.ts';

const trader = new Arus();

await runBars({
  onBatch(state, batch) {
    return trader.decide(state, batch);
  },
});
