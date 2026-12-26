import test from "node:test";
import assert from "node:assert/strict";

import {
  getNextSlideIndex,
  getWrappedSlideIndex,
} from "../src/carousel-utils.mjs";

test("wraps an index into the available slide range", () => {
  assert.equal(getWrappedSlideIndex(0, 4), 0);
  assert.equal(getWrappedSlideIndex(3, 4), 3);
  assert.equal(getWrappedSlideIndex(4, 4), 0);
  assert.equal(getWrappedSlideIndex(-1, 4), 3);
  assert.equal(getWrappedSlideIndex(-5, 4), 3);
});

test("normalizes fractional and invalid indices", () => {
  assert.equal(getWrappedSlideIndex(2.8, 4), 2);
  assert.equal(getWrappedSlideIndex(Number.NaN, 4), 0);
  assert.equal(getWrappedSlideIndex(Number.POSITIVE_INFINITY, 4), 0);
});

test("returns a safe sentinel when there are no slides", () => {
  assert.equal(getWrappedSlideIndex(0, 0), -1);
  assert.equal(getWrappedSlideIndex(0, -1), -1);
  assert.equal(getWrappedSlideIndex(0, 2.5), -1);
});

test("moves forward and backward across carousel boundaries", () => {
  assert.equal(getNextSlideIndex(0, 4, -1), 3);
  assert.equal(getNextSlideIndex(3, 4, 1), 0);
  assert.equal(getNextSlideIndex(1, 4, 1), 2);
  assert.equal(getNextSlideIndex(2, 4, -1), 1);
});

test("supports multi-step moves and invalid direction values", () => {
  assert.equal(getNextSlideIndex(0, 4, 5), 1);
  assert.equal(getNextSlideIndex(0, 4, -5), 3);
  assert.equal(getNextSlideIndex(2, 4, Number.NaN), 2);
});
