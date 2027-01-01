# Texture atlas bleed footprint

A sprite can sample neighboring atlas colors even if the crop rectangle is correct. This calculator answers a different question than frame placement or mip-chain storage: what is the minimum width of copied edge pixels needed under a deliberately ideal sampling model?

## Model and inputs

- A two-dimensional, conventional (center-sampled) atlas with power-of-two widths and heights, each 1–32768. A crop has a top-left pixel origin and positive integer dimensions. Input covers all geometric coordinates of this unrotated, half-open pixel rectangle, **including its edges**. No half-texel inset is assumed.
- At mip index m, exact aligned 2×2 box reduction from the previous level gives each mip texel the support of a 2^m × 2^m base-level block. Both dimensions must divide by 2^m. The allowed highest level is 0 through the smaller of log2(width) and log2(height); a rectangular texture whose short axis has already collapsed is not modeled.
- Sampling is ideal weighted-average bilinear filtering within each selected level. For trilinear filtering, include the upper mip level that can have nonzero weight. L0 is included. Only nonzero-weight taps count; real hardware precision is not simulated.
- Enter available **repeated edge pixels including the corner areas**, not blank space, transparent spacing, or the total gutter between two sprites. The padded rectangle must fit inside the atlas. Inputs are decimal ASCII integers, at most five digits each (up to 32768), except the maximum level, at most two digits.

For a one-dimensional crop [L,R) and scale s=2^m, the union of all positive-weight tap blocks over sample coordinates L through R inclusive is

    [s * floor(L/s - 0.5), s * (ceil(R/s - 0.5) + 1))

Subtract the lower end from L, and R from the upper end, to get the two necessary overhangs. Apply this independently to x and y. The per-level rows report left, top, right and bottom in **base pixels**, and how many more than the supplied borders are needed. A footprint outside the atlas has unknown wrapping/clamping behavior in this model; the geometric overhang is shown, but it cannot be called covered. The summary takes each edge's maximum across levels and identifies the first row with inadequate border or unsupported addressing.

## Example: a one-pixel movement matters

On a 64×64 atlas, use crop (19,16,16,16), 4 px edge copies on every side, and highest mip index 2. At L2 the support spans x=[16,40), y=[12,36). Required widths are 3/4/5/4; the right edge is short by one pixel.

For a synthetic horizontal black sprite on a white background, the sample exactly at x=35 uses the next mip block [36,40) with weight 1/4. That block contains one outside base pixel of four, so the ideal scalar mixture includes 1/16 (6.25%) of the neighboring color. Moving the crop to x=18 instead gives x=[16,36) and required widths 2/4/2/4 at L2. The 4 px border covers this example at every selected level.

## Limits and sources

This is a CPU geometry calculation, not a renderer or an inspection of an actual image. It does not test border content, color space, actual sampler state, artist-authored mipmaps, prefilter kernels other than the specified boxes, compressed texel interaction, anisotropy, address modes, UV/shader offsets or finite coordinate precision. No upload, GPU access, image open, or input/result storage is involved. A covered status applies only to the stated model.

References: [Vulkan conventional texel coordinates, linear filtering and mip selection](https://docs.vulkan.org/spec/latest/chapters/textures.html#textures-texel-filtering) (the API defines sampling, not our choice of box prefilter); [Tiled: editing tilesets](https://docs.mapeditor.org/en/stable/manual/editing-tilesets/) (the distinction between spacing and repeated border pixels). See [sprite-grid](sprite-grid.md) for crop-placement calculations, and [mipmap](mipmap.md) for texture memory estimates.
