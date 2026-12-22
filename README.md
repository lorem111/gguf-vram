# gguf-vram

Fast zero-dependency CLI companion to **[hans.ee/tools/vram](https://www.hans.ee/tools/vram)** for calculating local LLM / `llama.cpp` VRAM usage (weights + FP16/Q8/Q4 KV cache + CUDA overhead + `-ngl` layer offload estimates).

## Usage

```bash
npx gguf-vram 35 --quant Q4_K_M --ctx 32768 --kv Q8_0 --vram 24
# or Python:
pip install gguf-vram
gguf-vram 35 --quant Q4_K_M --ctx 32768 --kv Q8_0 --vram 24
```

Interactive multi-GPU & MoE calculator: **[hans.ee/tools/vram](https://www.hans.ee/tools/vram)**

### Popular Pre-Computed Model Guides
- [Qwen3.5-35B-A3B VRAM & GPU Fit](https://www.hans.ee/tools/vram/qwen3-5-35b-a3b)
- [Gemma 4 26B-A4B VRAM & GPU Fit](https://www.hans.ee/tools/vram/gemma-4-26b-a4b)
- [DeepSeek R1 / V3 671B VRAM & Offload](https://www.hans.ee/tools/vram/deepseek-r1-671b)
- [Llama 3.3 70B Instruct VRAM & GPU Fit](https://www.hans.ee/tools/vram/llama-3-3-70b-instruct)
- [Qwen3 32B VRAM & GPU Fit](https://www.hans.ee/tools/vram/qwen3-32b)

More tools by [Hans Kärtner](https://www.hans.ee/): [AI Semiconductor Bottleneck Map](https://www.hans.ee/tools/semis-map) · [2026 Estonian LLM Leaderboard](https://www.hans.ee/estonian-llm)
