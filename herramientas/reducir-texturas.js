// Reduce las texturas de un .glb (PNG 2048 px -> JPG 1024 px) para que el juego pese poco.
// Uso: node reducir-texturas.js entrada.glb salida.glb
// Convierte las imágenes con PowerShell (System.Drawing de Windows), sin instalar nada.
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const [, , ENTRADA, SALIDA] = process.argv;
const LADO = 1024, CALIDAD = 85;

const b = fs.readFileSync(ENTRADA);
if (b.readUInt32LE(0) !== 0x46546c67) throw new Error('No es un .glb: ' + ENTRADA);
const lenJ = b.readUInt32LE(12), json = JSON.parse(b.slice(20, 20 + lenJ).toString());
const bin = b.slice(20 + lenJ + 8, 20 + lenJ + 8 + b.readUInt32LE(20 + lenJ));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tex-'));

// 1) sacar las imágenes y convertirlas
const nuevas = {};
(json.images || []).forEach((im, i) => {
  const bv = json.bufferViews[im.bufferView], o = bv.byteOffset || 0;
  const ent = path.join(tmp, i + '.png'), sal = path.join(tmp, i + '.jpg');
  fs.writeFileSync(ent, bin.slice(o, o + bv.byteLength));
  const ps = `Add-Type -AssemblyName System.Drawing
$i=[System.Drawing.Image]::FromFile('${ent}');$n=New-Object System.Drawing.Bitmap ${LADO},${LADO}
$g=[System.Drawing.Graphics]::FromImage($n);$g.InterpolationMode='HighQualityBicubic';$g.DrawImage($i,0,0,${LADO},${LADO})
$c=[System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders()|?{$_.MimeType -eq 'image/jpeg'}
$p=New-Object System.Drawing.Imaging.EncoderParameters 1;$p.Param[0]=New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality),([long]${CALIDAD})
$n.Save('${sal}',$c,$p);$g.Dispose();$n.Dispose();$i.Dispose()`;
  execFileSync('powershell', ['-NoProfile', '-Command', ps]);
  nuevas[im.bufferView] = fs.readFileSync(sal);
  im.mimeType = 'image/jpeg';
});

// 2) rehacer el bloque binario con las imágenes nuevas (alineado a 4 bytes)
const trozos = []; let pos = 0;
json.bufferViews.forEach((bv, k) => {
  const datos = nuevas[k] || bin.slice(bv.byteOffset || 0, (bv.byteOffset || 0) + bv.byteLength);
  const relleno = (4 - (pos % 4)) % 4; if (relleno) { trozos.push(Buffer.alloc(relleno)); pos += relleno; }
  bv.byteOffset = pos; bv.byteLength = datos.length; trozos.push(datos); pos += datos.length;
});
let binNuevo = Buffer.concat(trozos); if (binNuevo.length % 4) binNuevo = Buffer.concat([binNuevo, Buffer.alloc(4 - binNuevo.length % 4)]);
json.buffers[0].byteLength = binNuevo.length;
let txt = Buffer.from(JSON.stringify(json)); if (txt.length % 4) txt = Buffer.concat([txt, Buffer.alloc(4 - txt.length % 4, 0x20)]);

const cab = Buffer.alloc(12); cab.writeUInt32LE(0x46546c67, 0); cab.writeUInt32LE(2, 4); cab.writeUInt32LE(12 + 8 + txt.length + 8 + binNuevo.length, 8);
const cj = Buffer.alloc(8); cj.writeUInt32LE(txt.length, 0); cj.writeUInt32LE(0x4e4f534a, 4);
const cb = Buffer.alloc(8); cb.writeUInt32LE(binNuevo.length, 0); cb.writeUInt32LE(0x004e4942, 4);
fs.writeFileSync(SALIDA, Buffer.concat([cab, cj, txt, cb, binNuevo]));
fs.rmSync(tmp, { recursive: true, force: true });
console.log(path.basename(SALIDA), (b.length / 1e6).toFixed(1) + ' MB ->', (fs.statSync(SALIDA).size / 1e6).toFixed(1) + ' MB');
