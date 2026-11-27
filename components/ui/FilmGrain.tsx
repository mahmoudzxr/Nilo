// Full-viewport film-grain overlay — a tiled SVG-noise texture that shifts
// position with a stepped animation (see .film-grain in globals.css). Pure
// CSS, no per-frame JS; reduced-motion users get a static texture via the
// global reduced-motion rules.
export function FilmGrain() {
  return (
    <div aria-hidden="true" className="film-grain">
      <div className="film-grain-layer" />
    </div>
  );
}
