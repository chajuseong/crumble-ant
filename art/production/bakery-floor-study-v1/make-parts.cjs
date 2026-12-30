const sharp = require('sharp');
const path = require('path');
const here = __dirname;
const W = 720, side = 7, inside = W - 2 * side, bandH = 8;
async function make(name, fixedHeight) {
  const input = path.join(here, 'source', `${name}.png`);
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let left = info.width, top = info.height, right = -1, bottom = -1;
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) if (data[(y * info.width + x) * 4 + 3] > 4) { left = Math.min(left, x); top = Math.min(top, y); right = Math.max(right, x); bottom = Math.max(bottom, y); }
  if (right < 0) throw Error(`${name}: empty image`);
  const crop = { left, top, width: right - left + 1, height: bottom - top + 1 };
  const naturalHeight = Math.round(crop.height * inside / crop.width);
  const height = fixedHeight ?? naturalHeight;
  const part = await sharp(input).extract(crop).resize(inside, height, { fit: 'fill' }).png().toBuffer();
  const shared = await sharp({ create: { width: inside, height: bandH, channels: 4, background: '#34190fff' } }).png().toBuffer();
  const overlays = [{ input: part, left: side, top: 0 }];
  if (name !== 'roof') overlays.push({ input: shared, left: side, top: 0 });
  if (name !== 'base') overlays.push({ input: shared, left: side, top: height - bandH });
  await sharp({ create: { width: W, height, channels: 4, background: '#00000000' } }).composite(overlays).withIccProfile('srgb').png().toFile(path.join(here, `bakery_floor_${name}.png`));
  console.log(`${name}: ${W}x${height}, natural height ${naturalHeight}, vertical ratio ${(height/naturalHeight).toFixed(3)}`);
  return height;
}
async function main() {
  const base = await make('base', 230), mid = await make('mid', 230), roof = await make('roof');
  const sprite = n => path.join(here, `bakery_floor_${n}.png`);
  const [r, m, b] = await Promise.all(['roof', 'mid', 'base'].map(n => sharp(sprite(n)).ensureAlpha().raw().toBuffer()));
  await sharp(Buffer.concat([r, m, m, b]), { raw: { width: W, height: roof + 2 * mid + base, channels: 4 } })
    .withIccProfile('srgb').png().toFile(path.join(here, 'bakery_floors_preview.png'));
}
main().catch(e => { console.error(e); process.exitCode = 1; });
