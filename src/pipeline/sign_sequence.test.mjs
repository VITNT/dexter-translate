import { test } from "node:test";
import assert from "node:assert/strict";
import { signSequence } from "../../client/sign-sequence.js";

test("CSL preserves repeated signs, Khmer, aliases and longest phrases", () => {
  const { steps, missing } = signSequence("HELLO, how are you? drink water អរគុណ thanks", "csl");
  assert.deepEqual(steps.map(step => step.media.src.split("/").pop()), [
    "hello_formal.mp4", "how_are_you.mp4", "drink_water_1.mp4", "thank_you.mp4", "thank_you.mp4"
  ]);
  assert.deepEqual(missing, []);
});

test("CSL reports unsupported and image-only words without losing adjacent clips", () => {
  const { steps, missing } = signSequence("Mom mystery Cambodia don’t want", "csl");
  assert.deepEqual(missing, ["mystery", "Cambodia"]);
  assert.deepEqual(steps.map(step => step.input), ["Mom", "don't want"]);
});

test("ASL uses recordings first, then spells unknown words in order", () => {
  const { steps, missing } = signSequence("hi, Jazz! 123 book", "asl");
  assert.deepEqual(steps.map(step => step.label), ["Hello", "J", "A", "Z", "Z", "Book"]);
  assert.deepEqual(steps.map(step => step.media.type), ["video", "image", "image", "image", "image", "video"]);
  assert.deepEqual(missing, ["123"]);
});

test("empty and punctuation-only input produces no clips", () => {
  assert.deepEqual(signSequence(" ... ? ", "asl"), { steps: [], missing: [] });
});
