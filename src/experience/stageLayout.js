// The ecosystem slot keeps its document position except for the displacement
// ScrollTrigger adds during pinning. Reconstruct it from scroll without a DOM read.
export function pinTravel(scroll, pin) {
  return pin ? Math.max(0, Math.min(scroll - pin.start, pin.end - pin.start)) : 0
}
