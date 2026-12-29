// SVGO's patched selector dependencies span newer major releases than its declared ranges.
// Verify the API Astro relies on still processes normal SVG styles before removing the overrides.
import assert from 'node:assert/strict';
import { optimize } from 'svgo';

const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><style>g&gt;rect.hero{fill:#123456}</style><g id="shape"><rect class="hero" x="1" y="1" width="18" height="18"/></g></svg>';
const result = optimize(svg, {
  plugins: [{ name: 'inlineStyles', params: { onlyMatchedOnce: false } }, { name: 'removeStyleElement' }],
});
assert.match(result.data, /fill:#123456|fill="#123456"/);
assert.doesNotMatch(result.data, /<style>/);
console.log('SVGO selector compatibility: style inlining passed');
