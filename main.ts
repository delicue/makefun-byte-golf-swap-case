import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const name = readdirSync('/input')[0];
const bytes = readFileSync('/input/' + name);
for (let i = 0; i < bytes.length; i += 1) {
  if ((bytes[i] | 32) - 97 >>> 0 < 26) bytes[i] ^= 32;
}
writeFileSync('/output/' + name.slice(0, -2) + 'out', bytes);
