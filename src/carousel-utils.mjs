export function getWrappedSlideIndex(index, slideCount) {
  if (!Number.isInteger(slideCount) || slideCount <= 0) return -1;

  const normalizedIndex = Number.isFinite(index) ? Math.trunc(index) : 0;
  return ((normalizedIndex % slideCount) + slideCount) % slideCount;
}

export function getNextSlideIndex(currentIndex, slideCount, direction) {
  if (!Number.isInteger(slideCount) || slideCount <= 0) return -1;

  const current = getWrappedSlideIndex(currentIndex, slideCount);
  const step = Number.isFinite(direction) ? Math.trunc(direction) : 0;
  return getWrappedSlideIndex(current + step, slideCount);
}
