import { test } from "node:test";
import assert from "node:assert/strict";
import { wavePose } from "../src/components/data/wavePose.js";
test("wave returns to the typing pose after finishing", () => {
  assert.deepEqual(wavePose(-1), wavePose(4));
  assert.equal(wavePose(0).lift, 0);
  assert.equal(wavePose(3.2).lift, 0);
});
test("raised palm stays outside the head and above the shoulder", () => {
  for (let t = 0.7; t < 2.5; t += 0.05) {
    const pose = wavePose(t);
    assert.ok(pose.wrist[0] > 0.8);
    assert.ok(pose.wrist[1] > 1.9);
    assert.ok(Math.abs(pose.palmZ) <= 0.23);
  }
});
test("raise and return have continuous endpoints", () => {
  const distance = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
  for (const boundary of [0, 0.65, 2.5, 3.2])
    assert.ok(
      distance(
        wavePose(boundary - 0.001).wrist,
        wavePose(boundary + 0.001).wrist,
      ) < 0.01,
    );
});
