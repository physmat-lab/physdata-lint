import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadKernel, auditPhysicalFrames } from './index.mjs';

const raw = fs.readFileSync(new URL('./physdata_lint_wasm.wasm', import.meta.url));
const mod = new WebAssembly.Module(raw);
assert.equal(WebAssembly.Module.imports(mod).length, 0, 'WASM must have zero imports');
const k = await loadKernel();
const clean = await auditPhysicalFrames([{ s0: 1.0, s1: 0.4, s2: 0.3, s3: 0.0, temp_k: 300, lwir_radiance: 50.0, transmittance: Math.exp(-1), alpha: 1, conc: 1, path_len: 1, albedo: 0.92 }]);
assert.equal(clean.ok, true);
assert.equal(clean.score, 100);
const dirty = await auditPhysicalFrames([{ s0: 1.0, s1: 0.9, s2: 0.9, s3: 0.0, temp_k: 300, lwir_radiance: 999.0, albedo: 1.4 }]);
assert.equal(dirty.ok, false);
assert.equal(dirty.violations.stokes, 1);
assert.equal(dirty.violations.planck_lwir, 1);
assert.equal(dirty.violations.white_furnace, 1);
console.log('PASS: physdata_lint_wasm zero-import WASM32 tests verified');
