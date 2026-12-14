// Verifica index.html y catalogo.html del directorio actual: sintaxis JS + piezas clave
import fs from 'fs'; import vm from 'vm';
let ok = true;
for (const f of ['index.html', 'catalogo.html']) {
  const h = fs.readFileSync(f, 'utf8');
  const js = [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n');
  try { new vm.Script(js, { filename: f }); console.log('OK sintaxis', f); }
  catch (e) { ok = false; console.error('ERROR sintaxis', f, e.message); }
}
const idx = fs.readFileSync('index.html', 'utf8');
for (const k of ['agregarAReceta', 'fichasRamos', 'duplicarRamo', 'exportarCatalogo(bajar)', 'apple-touch-icon', 'avisoIphone']) {
  if (!idx.includes(k)) { ok = false; console.error('FALTA', k); }
}
JSON.parse(fs.readFileSync('manifest.webmanifest', 'utf8'));
process.exit(ok ? 0 : 1);
