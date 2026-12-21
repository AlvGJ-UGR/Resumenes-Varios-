// Revisa el contenido del repositorio y avisa de errores típicos (no bloquea nada: solo deja avisos en GitHub).
import { readdirSync, readFileSync, statSync, appendFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
const ROOT = process.cwd(), SKIP = new Set(['.git', '.github', 'node_modules', 'tools', 'dev']);
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const isEx = n => /^(examenes|examen|exams?)$/.test(norm(n));
const files = [];
(function walk(d) { for (const n of readdirSync(d).sort()) { if (SKIP.has(n) || n.startsWith('.')) continue; const p = join(d, n), st = statSync(p); if (st.isDirectory()) walk(p); else files.push({ p, rel: relative(ROOT, p).split(sep).join('/'), size: st.size }); } })(ROOT);
const out = []; let nw = 0;
const warn = (f, line, msg) => { nw++; out.push(`::warning file=${f}${line ? ',line=' + line : ''}::${msg}`); };
const BLOCK = /^```[ \t]*(formula|formulas|flashcards|tarjetas|quiz|test|autoevaluacion)[ \t]*\n([\s\S]*?)\n```[ \t]*$/gim;
const lineOf = (txt, idx) => txt.slice(0, idx).split('\n').length;
for (const f of files) {
  const parts = f.rel.split('/'), ext = (f.rel.match(/\.([^.]+)$/) || [])[1]?.toLowerCase();
  if (ext === 'md' && parts.length >= 2 && !/^readme\./i.test(parts.at(-1))) {
    const t = readFileSync(f.p, 'utf8');
    if (t.startsWith('---') && !/^---\r?\n[\s\S]*?\r?\n---/.test(t)) warn(f.rel, 1, 'El bloque inicial (---) no está cerrado: la cabecera no se leerá.');
    if (!/^#\s+\S/m.test(t)) warn(f.rel, 1, 'No tiene ningún título «# …»; se usará el nombre del archivo.');
    const fences = (t.match(/^\s*```/gm) || []).length; if (fences % 2) warn(f.rel, 0, 'Hay un bloque de código ``` sin cerrar: el resto del documento se verá como código.');
    const dd = (t.match(/\$\$/g) || []).length; if (dd % 2) warn(f.rel, 0, 'Número impar de «$$»: alguna fórmula no está cerrada.');
    for (const m of t.matchAll(BLOCK)) {
      const kind = m[1].toLowerCase(), body = m[2], ln = lineOf(t, m.index);
      if (/^(flashcards|tarjetas)$/.test(kind)) { const bad = body.split('\n').filter(l => l.trim() && !l.includes('::') && !/^\s+\S/.test(l)); if (bad.length) warn(f.rel, ln, `Tarjetas sin «::» (se ignoran): «${bad[0].trim().slice(0, 60)}»`); }
      if (/^(quiz|test|autoevaluacion)$/.test(kind)) for (const g of body.split(/\n\s*\n/)) { const o = (g.match(/^\s*[-*]\s*\[( |x|X)\]/gm) || []); if (g.trim() && (o.length < 2 || !o.some(x => /x/i.test(x)))) warn(f.rel, ln, `Pregunta sin 2 opciones o sin respuesta correcta marcada con [x]: «${g.trim().split('\n')[0].slice(0, 60)}»`); }
    }
  }
  if (ext === 'pdf') {
    if (!(parts.length >= 3 && isEx(parts[1]))) warn(f.rel, 0, 'Este PDF no está dentro de «Asignatura/Examenes/», así que la web no lo mostrará.');
    if (f.size > 95 * 1024 * 1024) warn(f.rel, 0, 'Supera los 95 MB: GitHub no admite archivos de más de 100 MB.');
    else if (f.size > 25 * 1024 * 1024) warn(f.rel, 0, `Pesa ${(f.size / 1048576).toFixed(0)} MB: se abrirá lento en el móvil. Conviene comprimirlo.`);
    if (/[#?%]/.test(parts.at(-1))) warn(f.rel, 0, 'El nombre contiene #, ? o %: dará problemas en los enlaces. Cámbialo.');
  }
  if (/^temas\.txt$/i.test(parts.at(-1)) && parts.length === 3 && isEx(parts[1])) {
    const pdfs = files.filter(x => x.rel.startsWith(parts[0] + '/' + parts[1] + '/') && /\.pdf$/i.test(x.rel)).map(x => norm(x.rel.split('/').at(-1)).replace(/\.pdf$/, ''));
    readFileSync(f.p, 'utf8').split('\n').forEach((l, i) => {
      l = l.trim(); if (!l || l.startsWith('#')) return; const k = l.indexOf(':');
      if (k < 1) return warn(f.rel, i + 1, 'Formato esperado: «archivo.pdf: Tema 1, Tema 3».');
      const nm = norm(l.slice(0, k).trim()).replace(/\.pdf$/, ''); if (!pdfs.some(p => p === nm || p.endsWith('/' + nm))) warn(f.rel, i + 1, `No existe ningún PDF llamado «${l.slice(0, k).trim()}» en esta carpeta.`);
    });
  }
}
console.log(out.join('\n')); console.log(nw ? `Revisados ${files.length} archivos: ${nw} aviso(s).` : `Revisados ${files.length} archivos: todo correcto.`);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, nw ? `### ${nw} aviso(s) en el contenido\n\nMíralos en la pestaña de cambios o en las anotaciones de esta ejecución.\n` : '### Contenido correcto ✅\n');
