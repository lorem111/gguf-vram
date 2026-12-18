import argparse

BPW = {"IQ3_XS": 3.3, "IQ4_XS": 4.25, "Q4_K_M": 4.85, "Q5_K_M": 5.65, "Q6_K": 6.56, "Q8_0": 8.5, "FP16": 16.0}
KV_BYTES = {"FP16": 2.0, "Q8_0": 1.0, "Q4_0": 0.55}

def main():
    p = argparse.ArgumentParser(description="Local LLM / llama.cpp VRAM & KV-cache calculator (https://www.hans.ee/tools/vram)")
    p.add_argument("params_b", type=float, help="Total model parameters in billions (e.g. 35)")
    p.add_argument("--quant", default="Q4_K_M", choices=list(BPW.keys()))
    p.add_argument("--ctx", type=int, default=32768)
    p.add_argument("--kv", default="Q8_0", choices=list(KV_BYTES.keys()))
    p.add_argument("--layers", type=int, default=None)
    p.add_argument("--kv-heads", type=int, default=8)
    p.add_argument("--head-dim", type=int, default=128)
    p.add_argument("--vram", type=float, default=24.0)
    a = p.parse_args()

    layers = a.layers or (80 if a.params_b >= 60 else (64 if a.params_b >= 24 else 36))
    weights = (a.params_b * 1e9 * BPW[a.quant]) / 8 / 1e9
    kv = (2 * layers * a.kv_heads * a.head_dim * a.ctx * KV_BYTES[a.kv]) / 1e9
    overhead = 1.2
    total = weights + kv + overhead
    fits = total <= a.vram
    ngl = 99 if fits else max(0, int(((a.vram - overhead - kv * 0.5) / weights) * layers))
    print(f"Model: {a.params_b}B ({a.quant}) | Context: {a.ctx} ({a.kv} KV) | Target GPU: {a.vram} GB")
    print(f"  Weights:  {weights:.2f} GB")
    print(f"  KV Cache: {kv:.2f} GB")
    print(f"  Overhead: {overhead:.2f} GB")
    print(f"  TOTAL:    {total:.2f} GB  -->  {'FITS IN VRAM' if fits else f'OFFLOAD NEEDED (-ngl {ngl})'}")
    print("  Web UI:   https://www.hans.ee/tools/vram")

if __name__ == "__main__":
    main()
