#!/bin/sh
set -e
"${ZIG:-zig}" c++ -target wasm32-freestanding -fno-exceptions -fno-rtti -ffast-math -O3 -nostdlib -Wl,--no-entry -Wl,--export=start -Wl,--export=draw -Wl,--export=resolve -Wl,--export=clear -Wl,--export=stride -Wl,--export-memory engine/fallback.cpp -o engine/renderer.wasm
"${ZIG:-zig}" c++ -target wasm32-freestanding -fno-exceptions -fno-rtti -ffast-math -O3 -nostdlib -Wl,--no-entry -Wl,--export=start -Wl,--export=build -Wl,--export=trace -Wl,--export=denoise -Wl,--export-memory engine/rays.cpp -o engine/rays.wasm
