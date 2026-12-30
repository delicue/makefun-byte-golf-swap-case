// Node 22 ASCII case swap
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const name = readdirSync('/input')[0];
const swapByte = (b: number) => (b | 32) - 97 >>> 0 < 26 ? b ^ 32 : b;
writeFileSync('/output/' + name.slice(0, -2) + 'out', readFileSync('/input/' + name).map(swapByte));
