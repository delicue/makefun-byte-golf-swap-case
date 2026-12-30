// Node 22 ASCII case swap
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const name = readdirSync('/input')[0];
writeFileSync('/output/' + name.slice(0, -2) + 'out', readFileSync('/input/' + name).map((byte) => (byte | 32) - 97 >>> 0 < 26 ? byte ^ 32 : byte));
