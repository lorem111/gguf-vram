#!/usr/bin/env node
// gguf-vram — Local LLM & llama.cpp VRAM Calculator CLI
// Interactive web version: https://www.hans.ee/tools/vram

const BPW = { IQ3_XS: 3.3, IQ4_XS: 4.25, Q4_K_M: 4.85, Q5_K_M: 5.65, Q6_K: 6.56, Q8_0: 8.5, FP16: 16.0 };
const KV_BYTES = { FP16: 2.0, Q8_0: 1.0, Q4_0: 0.55 };

const args = process.argv.slice(2);
if (args.includes("-h") || args.includes("--help") || args.length === 0) {
  console.log(`gguf-vram — Local LLM / llama.cpp VRAM & KV-Cache Calculator
Web calculator: https://www.hans.ee/tools/vram

Usage:
  gguf-vram <paramsB> [--quant Q4_K_M] [--ctx 32768] [--kv Q8_0] [--layers 64] [--kv-heads 8] [--head-dim 128] [--vram 24]

Example:
  gguf-vram 35 --quant Q4_K_M --ctx 32768 --kv Q8_0 --vram 24`);
  process.exit(0);
}

const getArg = (flag, def) => {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};

const paramsB = parseFloat(args[0]);
const quant = getArg("--quant", "Q4_K_M").toUpperCase();
const ctx = parseInt(getArg("--ctx", "32768"), 10);
const kvType = getArg("--kv", "Q8_0").toUpperCase();
const layers = parseInt(getArg("--layers", paramsB >= 60 ? "80" : paramsB >= 24 ? "64" : "36"), 10);
const kvHeads = parseInt(getArg("--kv-heads", "8"), 10);
const headDim = parseInt(getArg("--head-dim", "128"), 10);
const gpuVram = parseFloat(getArg("--vram", "24"));

const bpw = BPW[quant] ?? 4.85;
const kvB = KV_BYTES[kvType] ?? 1.0;

const weightsGB = (paramsB * 1e9 * bpw) / 8 / 1e9;
const kvGB = (2 * layers * kvHeads * headDim * ctx * kvB) / 1e9;
const overheadGB = 1.2;
const totalGB = weightsGB + kvGB + overheadGB;
const fits = totalGB <= gpuVram;
const ngl = fits ? 99 : Math.max(0, Math.floor(((gpuVram - overheadGB - kvGB * 0.5) / weightsGB) * layers));

console.log(`Model: ${paramsB}B (${quant}) | Context: ${ctx} (${kvType} KV) | Target GPU: ${gpuVram} GB`);
console.log(`  Weights:  ${weightsGB.toFixed(2)} GB`);
console.log(`  KV Cache: ${kvGB.toFixed(2)} GB`);
console.log(`  Overhead: ${overheadGB.toFixed(2)} GB`);
console.log(`  TOTAL:    ${totalGB.toFixed(2)} GB  -->  ${fits ? "FITS IN VRAM" : `OFFLOAD NEEDED (-ngl ${ngl})`}`);
console.log(`  Web UI:   https://www.hans.ee/tools/vram`);
