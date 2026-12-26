// node tools/ktx.mjs in out mode(color|data) size quality
import { encodeToKTX2 } from 'ktx2-encoder'; import sharp from 'sharp'; import fs from 'fs';
export async function toKTX(src, out, { data = false, uastc = false, size = 2048, q = 190, raw = null } = {}) {
  let im = raw ? sharp(raw.data, { raw: raw.info }) : sharp(src); im = im.resize(size, size, { fit: 'fill', kernel: 'lanczos3' }).ensureAlpha();
  const { data: d, info } = await im.raw().toBuffer({ resolveWithObject: true });
  const r = await encodeToKTX2(new Uint8Array([0]), { isUASTC: uastc, generateMipmap: true, qualityLevel: q, compressionLevel: 1, isPerceptual: !data, isSetKTX2SRGBTransferFunc: !data, isNormalMap: false, needSupercompression: true, uastcLDRQualityLevel: 1, enableRDO: uastc, rdoQualityLevel: 1.5, imageDecoder: async () => ({ data: new Uint8Array(d), width: info.width, height: info.height }) });
  fs.writeFileSync(out, r); return r.length;
}
if (process.argv[1].endsWith('ktx.mjs')) { const [, , a, b, m, s, u] = process.argv; console.time('t'); console.log(await toKTX(a, b, { data: m === 'data', uastc: u === 'u', size: +s })); console.timeEnd('t'); }
