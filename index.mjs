// Zero-Dependency Universal ESM Loader (Node.js · Browser · Cloudflare Workers)
// License: MIT (Open-Core Edition) | Pro Batch MCP & Commercial Packs: https://physmatlab.com/tools.html

let _cached = null;

export async function loadKernel(wasmUrlOrBytes = null) {
  if (_cached && !wasmUrlOrBytes) return _cached;
  let bytes;
  if (wasmUrlOrBytes instanceof Uint8Array || wasmUrlOrBytes instanceof ArrayBuffer) {
    bytes = wasmUrlOrBytes;
  } else if (typeof wasmUrlOrBytes === 'string' && typeof fetch === 'function') {
    const res = await fetch(wasmUrlOrBytes);
    if (!res.ok) throw new Error('WASM fetch failed: ' + res.status);
    bytes = await res.arrayBuffer();
  } else if (typeof process !== 'undefined' && process.versions && process.versions.node) {
    const fs = await import('node:fs');
    const url = new URL('./physdata_lint_wasm.wasm', import.meta.url);
    bytes = fs.readFileSync(url);
  } else {
    const res = await fetch(new URL('./physdata_lint_wasm.wasm', import.meta.url));
    bytes = await res.arrayBuffer();
  }
  const mod = new WebAssembly.Module(bytes);
  const inst = new WebAssembly.Instance(mod, {});
  if (!wasmUrlOrBytes) _cached = inst.exports;
  return inst.exports;
}

export async function auditPhysicalFrames(frames) {
  const k = await loadKernel();
  const list = Array.isArray(frames) ? frames.slice(0, 1000) : [];
  let nanHits = 0, stokesViol = 0, planckViol = 0, beerViol = 0, furnaceViol = 0;
  for (const f of list) {
    const nums = [f.s0, f.s1, f.s2, f.s3, f.temp_k, f.lwir_radiance, f.transmittance, f.alpha, f.conc, f.path_len, f.albedo];
    if (nums.some((v) => v !== undefined && !Number.isFinite(Number(v)))) { nanHits += 1; continue; }
    if (f.s0 !== undefined && k.stokes_passivity_margin(f.s0, f.s1 || 0, f.s2 || 0, f.s3 || 0) < -1e-9) stokesViol += 1;
    if (f.temp_k !== undefined && f.lwir_radiance !== undefined) {
      const eps = k.planck_lwir_emissivity_ratio(f.temp_k, f.lwir_radiance);
      if (eps < 0 || eps > 1.02) planckViol += 1;
    }
    if (f.transmittance !== undefined && f.alpha !== undefined) {
      const res = k.beer_lambert_residual(f.transmittance, f.alpha, f.conc ?? 1, f.path_len ?? 1);
      if (res > 0.02) beerViol += 1;
    }
    if (f.albedo !== undefined && k.white_furnace_margin(f.albedo, 0.005) < 0) furnaceViol += 1;
  }
  const score = k.score_physdata_conservation(Math.max(1, list.length), nanHits, stokesViol, planckViol, beerViol, furnaceViol);
  return { ok: score >= 99.9 && nanHits + stokesViol + planckViol + beerViol + furnaceViol === 0, frames_checked: list.length, score: Math.round(score * 100) / 100, violations: { nan_inf: nanHits, stokes: stokesViol, planck_lwir: planckViol, beer_lambert: beerViol, white_furnace: furnaceViol } };
}
