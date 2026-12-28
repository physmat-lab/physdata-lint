<div align="center">

[![Zero-Import WASM](https://img.shields.io/badge/Zero--Import-2.1_KB_WASM32-0E0E0E?style=for-the-badge&logo=webassembly&logoColor=5EEAD4)](https://physmatlab.com/tools.html) [![License: MIT](https://img.shields.io/badge/License-MIT-0E0E0E?style=for-the-badge&logoColor=FAFAFA)](./LICENSE)

</div>

# PhysData-Lint WASM32 — Multi-Modality Physical AI Conservation Auditor

> First 2 KB zero-dependency conservation linter for Embodied AI & World-Model synthetic datasets: catches Stokes passivity breaches, impossible 8-14 um Planck LWIR radiances, Beer-Lambert errors & >1.0 albedo.

- **Binary Footprint**: `2103 bytes` · **Zero WASM Imports** (`imports === 0`) · **Zero npm Dependencies**
- **SHA-256**: `73e1b1ae0b63a42f091649d56733ba90d3594eb4e8ca5dbf668224c3992c2e84`
- **Live Zero-Upload Browser Sandbox**: https://physmatlab.com/tools.html
- **Remote MCP & x402 Edge Gateway**: `https://api.physmatlab.com/mcp` (tool: `audit_physical_conservation`)
- **License**: MIT Open-Core Edition (`BLUE_OCEAN_UNBORN`)

## Quick Start (Node.js / Browser / Cloudflare Workers)

```bash
git clone https://github.com/physmat-lab/physdata-lint.git
cd physdata-lint
node test.mjs
node cli.mjs
```

## Verified Benchmarks

| Metric | Measured Result |
|---|---|
| WASM Size & Imports | 2.1 KB · 0 Imports |
| Conservation Laws | Stokes + Planck 8-14um + Beer-Lambert + Albedo |
| Reference 4-Modality Proof | 6.29M px · 0 Violations (50K Free GitHub Release) |

## Open-Core vs Commercial Pro

| Tier | Scope | Access |
|---|---|---|
| **Free MIT Open-Core** | MIT open-source browser, CLI & CI linter for <=1,000 synthetic frames/samples + instant zero-upload conservation scorecard. | This Repo & [Browser Sandbox](https://physmatlab.com/tools.html) |
| **Commercial Pro / Enterprise** | Pro MCP batch certification + direct gateway to our 6.29M px zero-violation 4-Modality Physical Sensor Synthetic Data Pipeline ($2,500+ custom B2B). | [PhysMat Lab Pricing](https://physmatlab.com/pricing.html) · [Enterprise](https://physmatlab.com/enterprise.html) |

---

### Part of the PhysMat Lab Open-Core Ecosystem

- **Interactive Web Sandbox**: [Run Live in Zero-Upload WASM32 Browser Lab](https://physmatlab.com/tools.html)
- **Zero-Login 17-Tool MCP**: `https://api.physmatlab.com/mcp` ([Setup Guide](https://physmatlab.com/mcp.html))
- **Engineering Benchmarks & Journal**: [physmatlab.com/blog.html](https://physmatlab.com/blog.html)
- **Support & Commercial Licensing**: `hello@physmatlab.com` · `licensing@physmatlab.com`
