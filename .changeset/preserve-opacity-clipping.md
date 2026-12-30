---
'chroma-js': patch
---

Preserve `clipped()` and the original RGB channels when changing opacity with `alpha()` or `set('rgba.a', ...)`. This also lets `mix()` and color scales report when an interpolated color falls outside the RGB gamut.
