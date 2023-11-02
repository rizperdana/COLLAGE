# Blood Language → WebAssembly Guide (`anomalyco/blood`)

## 1. Setup Blood Locally (Optional — App Works Without It via JS Mirror)
```bash
curl -fsSLO https://github.com/anomalyco/blood/raw/HEAD/tools/install/install.sh && sh install.sh
export PATH="$HOME/.blood/bin:$PATH"
```
If using a coding agent, instruct it to read Blood's built-in skill (`skills/blood/SKILL.md` in the Blood repo) or run `blood guide` so it uses exact syntax for your installed Blood pre-alpha version.

This repository is verified with Blood `v0.0.23` (`blood check`, `blood test`, `wasm-ld` present).

## 2. Test & Compile to WebAssembly
WebAssembly builds require `wasm-ld`:
```bash
cd blood
blood check
blood test
blood build --target wasm32-unknown-unknown --release --emit cdylib -o ../js/engine/wasm/collage_engine.wasm
# Output binary: js/engine/wasm/collage_engine.wasm
```
The crate uses `package.blood` with `ffi: Ffi { symbols: [...] }` for the `@export`ed C-ABI names. All exported functions take/return `u64`, so JS calls them with `BigInt` (the bridge converts automatically).

## 3. Runtime Activation
`js/engine/bloodBridge.js` fetches `./js/engine/wasm/collage_engine.wasm` on boot:
- Found → badge switches to **🩸 Blood WASM Active** and executes native WASM exports.
- Not found → runs contract-identical JS mirrors (**🩸 Blood Spec (JS Mirror)**).
