import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

test("uses the dynamic viewport height and switches dialog spacing at 640px", async () => {
  const styles = await readFile(new URL("./dialog.css", import.meta.url), "utf8");

  // Desktop browser tests measure the spacing, but vh and dvh resolve to the same height there.
  assert.match(styles, /\.phi-dialog-content \{[^}]*max-height: calc\(100dvh\b/);
  assert.match(styles, /@media \(min-width: 640px\) \{\s*\.phi-dialog-positioner \{[^}]*padding-top:/);
});
