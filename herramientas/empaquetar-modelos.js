// Mete todos los .glb de la carpeta modelos/ dentro de modelos/modelos.js (en base64).
// Hace falta porque al abrir index.html con doble clic el navegador no deja leer archivos .glb sueltos.
// Uso: node herramientas/empaquetar-modelos.js   (o doble clic en actualizar-modelos.bat)
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'modelos');
const salida = {};
for (const f of fs.readdirSync(dir)) {
  if (!f.toLowerCase().endsWith('.glb')) continue;
  salida[f.slice(0, -4)] = fs.readFileSync(path.join(dir, f)).toString('base64');
  console.log('  + ' + f);
}
fs.writeFileSync(path.join(dir, 'modelos.js'),
  '// Generado por herramientas/empaquetar-modelos.js. No editar a mano.\nwindow.MODELOS_GLB=' + JSON.stringify(salida) + ';\n');
console.log(Object.keys(salida).length + ' modelos empaquetados en modelos/modelos.js');
