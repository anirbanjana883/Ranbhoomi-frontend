import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('src');
const walk = directory => fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? walk(path.join(directory, entry.name)) : [path.join(directory, entry.name)]);
const files = walk(root).filter(file => /\.(js|jsx)$/.test(file));
const problems = [];
for (const file of files) {
  const source = fs.readFileSync(file, 'utf8');
  const label = path.relative(root, file);
  const lines = source.trimEnd().split(/\r?\n/).length;
  if (lines > 300) problems.push(`${label}: ${lines} lines; extract a component, hook, or service (limit: 300).`);
  const imports = [...source.matchAll(/(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s*)['"]([^'"]+)['"]/g)];
  for (const [, specifier] of imports) {
    if (!specifier.startsWith('.')) continue;
    const target = path.resolve(path.dirname(file), specifier);
    if (![target, `${target}.js`, `${target}.jsx`, path.join(target, 'index.js'), path.join(target, 'index.jsx')].some(candidate => fs.existsSync(candidate) && fs.statSync(candidate).isFile())) problems.push(`${label}: missing import ${specifier}`);
    if (label !== 'main.jsx' && !label.startsWith(`app${path.sep}`) && target.includes(`${path.sep}app${path.sep}`)) problems.push(`${label}: features and shared modules must not depend on the app shell.`);
  }
  if (/\b(?:glow-red|backdrop-blur|drop-shadow-\[|shadow-\[|text-shadow)\b/.test(source)) problems.push(`${label}: decorative glow or blur conflicts with the matte design.`);
}
if (problems.length) { console.error(problems.join('\n')); process.exitCode = 1; }
else console.log(`Frontend architecture passed: ${files.length} modules, resolved imports, feature boundaries, and files within 300 lines.`);
