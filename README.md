# Wave Function Collapse (Tiled Model) <sup>[Live Demo](https://mrbraun99.github.io/Wave-function-collapse-tiled-model/)</sup>

Procedural image generator built on the Wave Function Collapse (WFC) algorithm with automatic tile-edge matching and chunk-based infinite generation. You can upload custom square tile images, inspect or adjust adjacency rules in a visual connection editor, and pan seamlessly across generated chunks.

<img src="assets/gif/main.gif" alt="Wave Function Collapse demo" width="480" />

<table>
  <tr><td><strong>Domain</strong></td><td>Procedural Generation, Constraint Solving</td></tr>
  <tr><td><strong>Algorithm</strong></td><td>Wave Function Collapse, Constraint Propagation, Backtracking, Edge-Pixel Matching</td></tr>
  <tr><td><strong>Data Structures</strong></td><td>BigInt Bitmasks, Symmetric Adjacency Table, Chunked World Grid</td></tr>
  <tr><td><strong>Stack</strong></td><td>Vanilla JS, p5.js, Web Workers</td></tr>
</table>

### ⚙️ How It Works

1. **Tile Extraction & Rule Matching:** Uploaded square tiles are rotated through all 4 orientations, deduplicated by pixel error, and matched along edge pixels to build symmetrical neighbor rules.
2. **Bitmask Constraint Solving:** A background Web Worker runs backtracking WFC using `BigInt` bitmasks and bitwise AND operations to quickly filter which tiles can be placed as neighbors, repeatedly picking the uncollapsed cell with the fewest options.
3. **Infinite Chunk Stitching:** As you pan the viewport, new `12×12` chunks are generated on demand using a `4`-tile overlapping border from neighboring chunks so patterns flow cleanly across seams.
