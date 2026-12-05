# StickVac Reviews — Independent Cordless Stick Vacuum Editorial Reviews

A pure editorial product-review publication comparing 7 leading cordless stick vacuums across hardwood dust illumination, carpet agitation, pet-hair anti-tangle combs, sealed HEPA filtration, wrist ergonomics, and long-term battery value.

- **Zero runtime dependencies** (pure Node ESM build + `node --test`)
- **Pure editorial review architecture** (Top 3 Award Showcase, Side-by-Side Comparison Matrix, Category Filter Tabs, 7 Long-Form Review Chapters with Pros/Cons & Buyer Fit, Testing Visuals, 3 oEmbed-Verified YouTube Video Comparisons, Buying Guide, and FAQ)
- **Privacy-respecting & Amazon Associates compliant** (affiliate tag injected strictly at CI build time via `AMAZON_AFFILIATE_TAG`; never hardcoded in public source)

## Commands

```bash
npm test                                    # Run unit & catalog integrity tests
npm run build                               # Clean build (empty affiliate tag)
AMAZON_AFFILIATE_TAG=demo-20 npm run build  # Build with custom affiliate tag
npm run dev                                 # Local preview server on http://127.0.0.1:4188
```

## Affiliate Disclosure

As an Amazon Associate I earn from qualifying purchases.

## License

MIT
