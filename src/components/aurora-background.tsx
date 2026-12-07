/** Living night-sky backdrop: drifting aurora light behind every page (pure CSS, GPU-friendly). */
export function AuroraBackground() {
  return (
    <div className="aurora" aria-hidden="true">
      <i className="aurora__blob aurora__blob--a" />
      <i className="aurora__blob aurora__blob--b" />
      <i className="aurora__blob aurora__blob--c" />
      <i className="aurora__blob aurora__blob--d" />
      <span className="aurora__stars" />
      <span className="aurora__grain" />
      <span className="aurora__vignette" />
    </div>
  );
}
