#!/usr/bin/env node
import { loadKernel, auditPhysicalFrames } from './index.mjs';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log('physdata-lint (MIT Open-Core WASM32) — https://physmatlab.com/tools.html');
  console.log('Usage: physdata-lint [--demo | --bench]');
  process.exit(0);
}

const k = await loadKernel();
const sample = [{ s0: 1.0, s1: 0.4, s2: 0.3, s3: 0.1, temp_k: 300, lwir_radiance: 50.0, transmittance: 0.3679, alpha: 1.0, conc: 1.0, path_len: 1.0, albedo: 0.88 }];
const report = await auditPhysicalFrames(sample);
console.log(JSON.stringify(report, null, 2));
