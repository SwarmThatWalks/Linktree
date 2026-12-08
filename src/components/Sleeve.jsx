/* Desktop: the record that follows the pointer. Moved by useSleeve through these refs. */
export default function Sleeve({ refs }) {
  return (
    <div className="sleeve" ref={refs.sleeveRef} aria-hidden="true">
      <div className="sleeve-tilt" ref={refs.tiltRef}>
        <div className="vinyl">
          <div className="vinyl-disc">
            <div className="vinyl-label" ref={refs.labelRef} />
          </div>
        </div>
        <div className="sleeve-cover">
          <img ref={refs.imgRef} alt="" decoding="async" />
        </div>
      </div>
    </div>
  );
}
