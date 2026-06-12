/**
 * Validates workspace dependency directions:
 * - @tooling/* cannot depend on apps/* or @packages/*
 * - @packages/* cannot depend on apps/*
 * - apps/* can depend on anything
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const WORKSPACE_DIRS = ['apps', 'packages', 'tooling'];

// Build a map: package name -> category
const packageCategory = new Map();

for (const category of WORKSPACE_DIRS) {
  const categoryDir = join(ROOT, category);
  if (!existsSync(categoryDir)) continue;

  for (const entry of readdirSync(categoryDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;

    const pkgJsonPath = join(categoryDir, entry.name, 'package.json');
    if (!existsSync(pkgJsonPath)) continue;

    const pkg = JSON.parse(readFileSync(pkgJsonPath, 'utf8'));
    packageCategory.set(pkg.name, { category, dir: entry.name });
  }
}

// Rules: category -> list of categories it CANNOT depend on
const FORBIDDEN = {
  tooling: ['apps', 'packages'],
  packages: ['apps'],
};

const violations = [];

for (const [pkgName, { category }] of packageCategory) {
  const forbidden = FORBIDDEN[category];
  if (!forbidden) continue;

  // Find this package's package.json
  const categoryDir = join(ROOT, category);
  for (const entry of readdirSync(categoryDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;

    const pkgJsonPath = join(categoryDir, entry.name, 'package.json');
    if (!existsSync(pkgJsonPath)) continue;

    const pkg = JSON.parse(readFileSync(pkgJsonPath, 'utf8'));
    if (pkg.name !== pkgName) continue;

    const allDeps = {
      ...pkg.dependencies,
      ...pkg.devDependencies,
    };

    for (const depName of Object.keys(allDeps)) {
      const dep = packageCategory.get(depName);
      if (dep && forbidden.includes(dep.category)) {
        violations.push(
          `  ${pkgName} (${category}/) -> ${depName} (${dep.category}/)`,
        );
      }
    }
  }
}

if (violations.length > 0) {
  console.error('\nWorkspace dependency violations found:\n');
  for (const v of violations) {
    console.error(v);
  }
  console.error('\nRules:');
  console.error('  - tooling/* cannot depend on apps/* or packages/*');
  console.error('  - packages/* cannot depend on apps/*\n');
  process.exit(1);
}

console.log('Workspace dependency check passed.');
