# gguf-vram

Fast zero-dependency CLI companion to **[hans.ee/tools/vram](https://www.hans.ee/tools/vram)** for calculating local LLM / `llama.cpp` VRAM usage (weights + FP16/Q8/Q4 KV cache + CUDA overhead + `-ngl` layer offload estimates).

## Usage

```bash
npx gguf-vram 35 --quant Q4_K_M --ctx 32768 --kv Q8_0 --vram 24
# or Python:
pip install gguf-vram
gguf-vram 35 --quant Q4_K_M --ctx 32768 --kv Q8_0 --vram 24
```

Interactive multi-GPU & MoE calculator: **https://www.hans.ee/tools/vram**
