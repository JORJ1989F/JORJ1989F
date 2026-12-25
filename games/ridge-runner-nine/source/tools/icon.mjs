import sharp from 'sharp'; import fs from 'fs';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect x="6" y="6" width="244" height="244" rx="46" fill="#1C4437" stroke="#F5F5F0" stroke-width="10"/><g fill="none" stroke="#F5F5F0" stroke-linecap="round" stroke-width="13"><path d="M28 108 Q70 40 116 92 T228 74"/><path d="M28 154 Q74 88 122 138 T228 122" opacity=".75"/><path d="M28 200 Q78 142 128 184 T228 170" opacity=".5"/></g><circle cx="86" cy="118" r="19" fill="#F0643C"/><circle cx="176" cy="162" r="19" fill="#F0643C"/></svg>`;
const sizes = [16, 24, 32, 48, 64, 128, 256], pngs = await Promise.all(sizes.map(s => sharp(Buffer.from(svg), { density: 300 }).resize(s, s).png().toBuffer()));
const h = Buffer.alloc(6 + 16 * sizes.length); h.writeUInt16LE(1, 2); h.writeUInt16LE(sizes.length, 4); let off = h.length;
sizes.forEach((s, i) => { const o = 6 + i * 16; h[o] = s % 256; h[o + 1] = s % 256; h.writeUInt16LE(1, o + 4); h.writeUInt16LE(32, o + 6); h.writeUInt32LE(pngs[i].length, o + 8); h.writeUInt32LE(off, o + 12); off += pngs[i].length; });
fs.writeFileSync('electron/icon.ico', Buffer.concat([h, ...pngs]));
